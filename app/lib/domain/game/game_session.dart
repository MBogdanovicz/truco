import 'dart:math';

import 'ai.dart';
import 'cards.dart';
import 'rules.dart';
import 'table_view.dart';
import 'truco_game.dart';

/// Frames per human seat produced by one call, in order.
typedef Frames = Map<int, List<TableView>>;

/// Delays between frames, so people can follow the computer's moves.
abstract final class FrameDelays {
  static const move = 850;
  static const afterRound = 1400;
  static const nextHand = 2200;

  /// After someone showed their cards, a little longer to look at them.
  static const afterShown = 3500;

  /// How long players have to show their cards after a hand worth 3+.
  static const revealWindow = 5000;

  /// A computer answering a raise after its partner's opinion: time to
  /// read the opinion first.
  static const afterOpinion = 1500;

  /// Between the computer players' draws for the first dealer.
  static const drawPick = 600;

  /// Showing the drawn cards before the first hand is dealt.
  static const afterDraw = 2800;

  /// How long people have to draw a card for the first dealer.
  static const drawWindow = 10000;
}

/// One game run by its authority (this device for a game against the
/// computer, the server for online games): humans' actions come in, bots
/// play until a human must act, and every step becomes a [TableView] frame
/// for each human seat.
///
/// The whole state is ([rules], [seed], [firstDealer], [bots], [log]); the
/// log holds every action (bots' too), so the server can store it and
/// rebuild the game on each request.
class GameSession {
  GameSession({
    required this.rules,
    required this.seed,
    required this.firstDealer,
    required List<AiLevel?> bots,
    List<Map<String, Object?>> log = const [],
    Random? random,
    bool drawDealer = false,
    this.styles = const [],
  }) : bots = List.unmodifiable(bots),
       _random = random ?? Random(),
       // A game that started with a draw says so in its first log entry.
       drawDealer = drawDealer || (log.isNotEmpty && log.first['t'] == 'draw'),
       log = [] {
    assert(this.bots.length == 4);
    if (this.drawDealer) {
      if (log.isEmpty) this.log.add(const {'t': 'draw'});
      _drawing = true;
      _spread = ([
        ...fullDeck,
      ]..shuffle(Random(seed ^ 0x2545F491))).take(drawCount).toList();
      // Only so [game] is never empty: it is replaced once the dealer is
      // known, and nobody sees or plays it.
      game = TrucoGame(rules: rules, seed: seed ^ 0x5BD1E995);
    } else {
      game = TrucoGame(rules: rules, seed: seed, firstDealer: firstDealer);
    }
    for (final entry in log) {
      _applyLogged(entry);
    }
    if (!_drawing) talk.apply(game.events.skip(_seen));
    _seen = game.events.length;
  }

  /// Before the first hand, everyone draws a card from the spread deck and
  /// the highest deals ([firstDealer] is used only if no person draws).
  final bool drawDealer;

  /// Cards spread for the draw.
  static const drawCount = 20;
  bool _drawing = false;
  List<Card> _spread = const [];
  final Map<int, int> _picks = {};

  /// The game waits for people to draw a card for the first dealer.
  bool get drawing => _drawing;

  /// Higher wins: rank first, then suit (paus > copas > espadas > ouros).
  static int drawStrength(Card c) => c.rank.index * 4 + c.suit.index;

  int _highestDraw() {
    var best = _picks.keys.first;
    for (final s in _picks.keys) {
      if (drawStrength(_spread[_picks[s]!]) >
          drawStrength(_spread[_picks[best]!])) {
        best = s;
      }
    }
    return best;
  }

  DrawView _drawView(int seat, {int? dealer, bool timedOut = false}) =>
      DrawView(
        count: _spread.length,
        picks: Map.unmodifiable(_picks),
        cards: dealer == null || timedOut
            ? const {}
            : {for (final e in _picks.entries) e.key: _spread[e.value]},
        dealer: dealer,
        timedOut: timedOut,
        canPick:
            _drawing &&
            dealer == null &&
            isHuman(seat) &&
            !_picks.containsKey(seat),
      );

  void _drawSnapshot(
    Frames frames,
    int delayMs, {
    int? dealer,
    bool timedOut = false,
  }) {
    for (final s in humanSeats) {
      (frames[s] ??= []).add(
        TableView.of(
          game,
          s,
          talk: TableTalk(),
          mayAnswer: (_) => false,
          delayMs: delayMs,
          draw: _drawView(s, dealer: dealer, timedOut: timedOut),
        ),
      );
    }
  }

  /// [seat] draws the card at [index] of the spread.
  Frames pick(int seat, int index) {
    if (!_drawing ||
        !isHuman(seat) ||
        _picks.containsKey(seat) ||
        index < 0 ||
        index >= _spread.length ||
        _picks.containsValue(index)) {
      throw GameRuleError('cannot draw $index');
    }
    _picks[seat] = index;
    log.add({'t': 'pick', 's': seat, 'i': index});
    final frames = <int, List<TableView>>{};
    _drawSnapshot(frames, 0);
    _advance(frames);
    return frames;
  }

  /// Everyone has drawn (or time ran out): the real game starts.
  void _beginGame(int dealer) {
    _drawing = false;
    game = TrucoGame(rules: rules, seed: seed, firstDealer: dealer);
    talk.resetForNewGame();
    _seen = 0;
  }

  /// Time to draw ran out: people who didn't draw get a random card; if
  /// no person drew at all, the dealer is drawn by lot as before.
  int? _closeDraw() {
    if (!humanSeats.any(_picks.containsKey)) return null;
    final r = Random(seed);
    for (var s = 0; s < 4; s++) {
      if (_picks.containsKey(s)) continue;
      final free = [
        for (var i = 0; i < _spread.length; i++)
          if (!_picks.containsValue(i)) i,
      ];
      _picks[s] = free[r.nextInt(free.length)];
    }
    return _highestDraw();
  }

  final TrucoRules rules;
  final int seed;
  final int firstDealer;

  /// Level of the computer player in each seat; null for a person.
  final List<AiLevel?> bots;

  /// Each bot's temper, by seat (none: neutral). Not part of the log: the
  /// moves are, so a replay doesn't need them.
  final List<BotStyle> styles;

  BotStyle _styleOf(int seat) =>
      seat < styles.length ? styles[seat] : BotStyle.neutral;

  /// What a raise from each seat says about their cards (see
  /// [TrucoBot.raiseWeights]): an easy computer calls at random, a loose
  /// one ("truca à toa", lots of facão) says less, a careful one more.
  List<double> get _raiseWeights => [
    for (var s = 0; s < 4; s++)
      switch (bots[s]) {
        null => 1.8,
        AiLevel.easy => 1.0,
        _ =>
          (1.8 - _styleOf(s).raise * -4 - (_styleOf(s).facao - 1) * 0.15).clamp(
            1.0,
            2.4,
          ),
      },
  ];
  final List<Map<String, Object?>> log;
  final Random _random;
  late TrucoGame game;
  final TableTalk talk = TableTalk();
  int _seen = 0;

  /// People done with the "mostrar cartas" moment of this hand.
  final Set<int> _ready = {};
  bool _revealClosed = false;

  bool isHuman(int seat) => bots[seat] == null;
  Iterable<int> get humanSeats => [
    for (var s = 0; s < 4; s++)
      if (isHuman(s)) s,
  ];

  TableView viewFor(int seat, {int delayMs = 0}) => TableView.of(
    game,
    seat,
    talk: _drawing ? TableTalk() : talk,
    mayAnswer: isHuman,
    delayMs: delayMs,
    revealing: revealing,
    canShow: canShowFor(seat),
    canSuggest: canSuggestFor(seat),
    suggestions: _suggestionsNow,
    canSignal: canSignalFor(seat),
    mySignal: _signalsNow[seat],
    partnerSignal: _signalsNow[partnerOf(seat)],
    signals: _signalsNow,
    draw: _drawing ? _drawView(seat) : null,
  );

  // ----------------------------------------------------------- signals --

  /// Signals of this round, by seat ("call" or "help"), keyed by
  /// "hand-round".
  final Map<String, Map<int, String>> _signals = {};

  String get _roundKey => '${game.handNumber}-${game.rounds.length}';

  Map<int, String> get _signalsNow => game.phase == GamePhase.playing
      ? (_signals[_roundKey] ?? const {})
      : const {};

  /// Place of [seat] in the round: 0 leads, 3 is the pé.
  int _placeInRound(int seat) => (seat - (game.foot + 1) + 4) % 4;

  /// The contra-pé (3rd) and the pé (4th), before their partner plays in
  /// the round, once per round. Not in a mão de ferro.
  bool _maySignal(int seat) {
    if (game.phase != GamePhase.playing || game.iron) return false;
    final place = _placeInRound(seat);
    if (place < 2) return false;
    final partnerPlace = place - 2;
    return game.currentPlays.length <= partnerPlace &&
        !(_signals[_roundKey]?.containsKey(seat) ?? false);
  }

  bool canSignalFor(int seat) => isHuman(seat) && _maySignal(seat);

  /// [seat] signals the partner: "call" (chamar o jogo) or "help".
  Frames signal(int seat, String kind) {
    if (!canSignalFor(seat)) throw GameRuleError('no signal now');
    if (kind != 'call' && kind != 'help') throw GameRuleError('bad signal');
    (_signals[_roundKey] ??= {})[seat] = kind;
    log.add({'t': 'signal', 's': seat, 'k': kind});
    final frames = <int, List<TableView>>{};
    _snapshot(frames, 0);
    return frames;
  }

  /// A computer at the contra-pé or the pé signals the person who plays
  /// before it: "call" with a real game (a manilha and another strong card,
  /// or a manilha as the last card), "help" with nothing good. A lone gato
  /// or copas is not a game: it would have to be spent on a low card. Easy
  /// and medium computers sometimes call with it anyway.
  void _botSignals(Frames frames) {
    if (game.phase != GamePhase.playing) return;
    final waiting = game.turn;
    if (!isHuman(waiting)) return;
    final bot = partnerOf(waiting);
    if (isHuman(bot) || !_maySignal(bot)) return;
    final kind = botSignalFor(
      [for (final c in game.handOf(bot)) rules.strength(c, vira: game.vira)],
      bots[bot] ?? AiLevel.medium,
      _random,
    );
    if (kind == null || _random.nextDouble() < 0.25) return;
    (_signals[_roundKey] ??= {})[bot] = kind;
    log.add({'t': 'signal', 's': bot, 'k': kind});
    _snapshot(frames, 0);
  }

  // ------------------------------------------------------- suggestions --

  /// What the partners of whoever answers said they'd do ("Joga!",
  /// "Corre!"), by raise ("hand-level") and seat. Only advice: the player on
  /// turn decides.
  final Map<String, Map<int, String>> _suggestions = {};

  String? get _raiseKey {
    final p = game.pending;
    if (game.phase != GamePhase.raisePending || p == null) return null;
    return '${game.handNumber}-${p.toLevel}';
  }

  Map<int, String> get _suggestionsNow => _suggestions[_raiseKey] ?? const {};

  bool canSuggestFor(int seat) {
    final key = _raiseKey;
    final p = game.pending;
    return key != null &&
        p != null &&
        isHuman(seat) &&
        teamOfSeat(seat) != p.team &&
        seat != game.responder &&
        !(_suggestions[key]?.containsKey(seat) ?? false);
  }

  String _suggestionText(String answer) {
    final p = game.pending!;
    return switch (answer) {
      'accept' => 'Joga!',
      'fold' => 'Corre!',
      _ => '${rules.raiseName(p.toLevel)}!',
    };
  }

  void _suggest(int seat, String answer) {
    (_suggestions[_raiseKey!] ??= {})[seat] = _suggestionText(answer);
  }

  /// [seat] suggests an answer to the partner who must answer the raise.
  Frames suggest(int seat, String answer) {
    if (!canSuggestFor(seat)) throw GameRuleError('nothing to suggest');
    if (!const ['accept', 'fold', 'raise'].contains(answer)) {
      throw GameRuleError('bad suggestion');
    }
    if (answer == 'raise' && game.pending!.toLevel + 1 >= rules.stakes.length) {
      throw GameRuleError('no higher raise');
    }
    _suggest(seat, answer);
    log.add({'t': 'suggest', 's': seat, 'a': answer});
    final frames = <int, List<TableView>>{};
    _snapshot(frames, 0);
    // A computer that was waiting for this opinion answers now.
    _advance(frames);
    return frames;
  }

  // ---------------------------------------------- partner's opinion --

  /// How long a computer that must answer a raise waits for its partner (a
  /// person) to say what they'd do.
  static const opinionWindow = 10000;

  /// Raises ("hand-level") whose wait for the partner's opinion is over.
  final Set<String> _opinionClosed = {};

  /// The computer that must answer the raise waits for its partner, a
  /// person, to give an opinion (at most [opinionWindow]; see [timeout]).
  /// Not in slow games, where nobody may be at the table.
  bool get opining {
    final key = _raiseKey;
    final responder = game.responder;
    if (key == null || responder == null || rules.isSlow) return false;
    if (isHuman(responder)) return false;
    final partner = partnerOf(responder);
    return isHuman(partner) &&
        !_opinionClosed.contains(key) &&
        !(_suggestions[key]?.containsKey(partner) ?? false);
  }

  /// The opinion the partner of [seat] gave on the pending raise, if any:
  /// "accept", "fold" or "raise".
  String? _adviceFor(int seat) {
    final text = _suggestionsNow[partnerOf(seat)];
    if (text == null) return null;
    return switch (text) {
      'Joga!' => 'accept',
      'Corre!' => 'fold',
      _ => 'raise',
    };
  }

  /// A computer partner of whoever must answer (a person or another
  /// computer) says what it would do, as soon as the raise comes.
  void _botSuggests(Frames frames) {
    final key = _raiseKey;
    final p = game.pending;
    if (key == null || p == null) return;
    final responder = game.responder;
    if (responder == null) return;
    final partner = partnerOf(responder);
    if (isHuman(partner) ||
        (_suggestions[key]?.containsKey(partner) ?? false)) {
      return;
    }
    final answer = TrucoBot(
      bots[partner]!,
      random: _random,
      style: _styleOf(partner),
      raiseWeights: _raiseWeights,
    ).suggestAnswer(game.viewFor(partner));
    final a = switch (answer) {
      Accept() => 'accept',
      Raise() => 'raise',
      _ => 'fold',
    };
    _suggest(partner, a);
    log.add({'t': 'suggest', 's': partner, 'a': a});
    _snapshot(frames, FrameDelays.move);
  }

  /// After a hand worth 3+, the game waits a moment (see
  /// [FrameDelays.revealWindow]) for people to show their cards, until each
  /// person who could has shown them or passed, or the time runs out
  /// ([timeout]). Not in slow games.
  bool get revealing =>
      !_drawing &&
      !rules.isSlow &&
      !_revealClosed &&
      game.revealOpen &&
      humanSeats.any((s) => game.canShow(s) && !_ready.contains(s));

  bool canShowFor(int seat) =>
      isHuman(seat) &&
      revealing &&
      game.canShow(seat) &&
      !_ready.contains(seat);

  /// [seat] shows their cards ("Mostrar cartas").
  Frames show(int seat) {
    if (!canShowFor(seat)) throw GameRuleError('nothing to show');
    game.showCards(seat);
    log.add({'t': 'show', 's': seat});
    final frames = <int, List<TableView>>{};
    _snapshot(frames, 0);
    _advance(frames);
    return frames;
  }

  /// [seat] doesn't want to show their cards: the next hand needn't wait.
  Frames pass(int seat) {
    if (!canShowFor(seat)) throw GameRuleError('nothing to pass');
    _ready.add(seat);
    log.add({'t': 'ready', 's': seat});
    final frames = <int, List<TableView>>{};
    // The question goes away at once; the next hand follows as usual.
    _snapshot(frames, 0);
    _advance(frames);
    return frames;
  }

  /// A person's move. Throws [GameRuleError] if it isn't theirs to make.
  Frames act(int seat, GameAction action) {
    if (!isHuman(seat) || action.seat != seat) {
      throw GameRuleError('seat $seat is not a person');
    }
    if (_drawing) throw GameRuleError('drawing for the dealer');
    game.apply(action);
    log.add(actionToJson(action));
    final frames = <int, List<TableView>>{};
    _snapshot(frames, 0);
    _advance(frames);
    return frames;
  }

  /// "Mão de ferro": a person picks a face-down card by position.
  Frames actBlind(int seat, int index) {
    final hand = game.handOf(seat);
    if (index < 0 || index >= hand.length) {
      throw GameRuleError('no card $index');
    }
    return act(seat, PlayCard(seat, hand[index]));
  }

  /// The person the game waits for, or null (game over, or a bot's move).
  int? get waitingFor {
    if (_drawing) return null;
    switch (game.phase) {
      case GamePhase.playing:
        return isHuman(game.turn) ? game.turn : null;
      case GamePhase.raisePending:
      case GamePhase.decision:
        final team = game.phase == GamePhase.decision
            ? game.decisionTeam!
            : game.pending!.team.other;
        final responder = game.responder;
        if (responder != null && isHuman(responder)) return responder;
        // Only the player on turn answers a raise.
        if (game.phase == GamePhase.raisePending) return null;
        for (var s = 0; s < 4; s++) {
          if (teamOfSeat(s) == team && isHuman(s)) return s;
        }
        return null;
      case GamePhase.handOver:
      case GamePhase.gameOver:
        return null;
    }
  }

  /// The person took too long: the computer moves for them. With
  /// [missLimit] (tournament games), missing that many moves in a row
  /// gives the game up (W.O.).
  Frames timeout({AiLevel level = AiLevel.medium, int? missLimit}) {
    if (_drawing) {
      log.add(const {'t': 'draw-end'});
      final frames = <int, List<TableView>>{};
      final dealer = _closeDraw();
      _finishDraw(frames, dealer);
      _advance(frames);
      return frames;
    }
    if (waitingFor == null && opining) {
      // The partner didn't give an opinion: the computer answers alone.
      _opinionClosed.add(_raiseKey!);
      log.add(const {'t': 'opine-end'});
      final frames = <int, List<TableView>>{};
      _advance(frames);
      if (frames.isEmpty) _snapshot(frames, 0);
      return frames;
    }
    if (waitingFor == null && revealing) {
      // Time to show the cards is over: deal the next hand.
      _revealClosed = true;
      log.add(const {'t': 'reveal-end'});
      final frames = <int, List<TableView>>{};
      _advance(frames);
      if (frames.isEmpty) _snapshot(frames, 0);
      return frames;
    }
    final seat = waitingFor;
    if (seat == null) throw GameRuleError('nobody to wait for');
    final action = TrucoBot(level, random: _random).decide(game.viewFor(seat));
    final frames = act(seat, action);
    // Marks the move as the computer's (see [missedInARow]).
    final i = log.lastIndexWhere((e) => e['s'] == seat);
    log[i] = {...log[i], 'to': true};
    if (missLimit != null &&
        game.phase != GamePhase.gameOver &&
        missedInARow(seat) >= missLimit) {
      final more = forfeit(seat);
      more.forEach((s, list) => (frames[s] ??= []).addAll(list));
    }
    return frames;
  }

  /// Moves of [seat] in a row (the latest ones) made by the computer
  /// because time ran out.
  int missedInARow(int seat) {
    var n = 0;
    for (final e in log.reversed) {
      if (e['s'] != seat) continue;
      if (e['to'] != true) break;
      n++;
    }
    return n;
  }

  /// [seat]'s team gives the game up (left a tournament game).
  Frames forfeit(int seat) {
    if (_drawing) _beginGame(firstDealer);
    game.forfeit(teamOfSeat(seat));
    log.add({'t': 'forfeit', 's': seat});
    final frames = <int, List<TableView>>{};
    _snapshot(frames, 0);
    return frames;
  }

  /// Applies a person's action sent as JSON (online games).
  Frames actJson(int seat, Map<String, Object?> j) => switch (j['t']) {
    'blind' => actBlind(seat, j['i']! as int),
    'pick' => pick(seat, j['i']! as int),
    'show' => show(seat),
    'ready' => pass(seat),
    'suggest' => suggest(seat, j['a']! as String),
    'signal' => signal(seat, j['k']! as String),
    _ => act(seat, actionFromJson({...j, 's': seat})),
  };

  /// Lets the computer play until a person must act (e.g. at the start).
  Frames advance() {
    final frames = <int, List<TableView>>{};
    _advance(frames);
    if (frames.isEmpty) _snapshot(frames, 0);
    return frames;
  }

  /// Shows the drawn cards (or that time ran out) and starts the game with
  /// that dealer ([dealer] null: drawn by lot).
  void _finishDraw(Frames frames, int? dealer) {
    final timedOut = dealer == null;
    final d = dealer ?? firstDealer;
    _drawSnapshot(
      frames,
      timedOut ? 0 : FrameDelays.move,
      dealer: d,
      timedOut: timedOut,
    );
    _beginGame(d);
    _snapshot(frames, timedOut ? 1800 : FrameDelays.afterDraw);
  }

  void _advance(Frames frames) {
    if (_drawing) {
      // The computer players draw, one after another.
      for (var s = 0; s < 4; s++) {
        if (isHuman(s) || _picks.containsKey(s)) continue;
        final free = [
          for (var i = 0; i < _spread.length; i++)
            if (!_picks.containsValue(i)) i,
        ];
        _picks[s] = free[_random.nextInt(free.length)];
        log.add({'t': 'pick', 's': s, 'i': _picks[s]});
        _drawSnapshot(frames, FrameDelays.drawPick);
      }
      if (_picks.length < 4) return;
      _finishDraw(frames, _highestDraw());
    }
    while (true) {
      final phase = game.phase;
      if (phase == GamePhase.gameOver) return;
      if (phase == GamePhase.handOver) {
        _botsReveal(frames);
        if (revealing) return;
        final wait = game.shown.isEmpty
            ? FrameDelays.nextHand
            : FrameDelays.afterShown;
        _nextHand();
        log.add(const {'t': 'next'});
        _snapshot(frames, wait);
        continue;
      }
      final seat = _botToMove();
      if (seat == null) {
        _botSuggests(frames);
        _botSignals(frames);
        return;
      }
      if (game.phase == GamePhase.raisePending &&
          !isHuman(partnerOf(seat)) &&
          _adviceFor(seat) == null) {
        // Pair play: the partner says what it would do first.
        _botSuggests(frames);
      }
      final wait = talk.roundJustEnded
          ? FrameDelays.afterRound
          : game.phase == GamePhase.raisePending && _adviceFor(seat) != null
          ? FrameDelays.afterOpinion
          : FrameDelays.move;
      final action =
          TrucoBot(
            bots[seat]!,
            random: _random,
            style: _styleOf(seat),
            raiseWeights: _raiseWeights,
          ).decide(
            game.viewFor(seat),
            partnerSignal: _signalsNow[partnerOf(seat)],
            partnerAdvice: game.phase == GamePhase.raisePending
                ? _adviceFor(seat)
                : null,
            adviceFromPerson: isHuman(partnerOf(seat)),
          );
      game.apply(action);
      log.add(actionToJson(action));
      _snapshot(frames, wait);
    }
  }

  /// The bot whose move the game waits for, or null when a person must act.
  int? _botToMove() {
    switch (game.phase) {
      case GamePhase.playing:
        return isHuman(game.turn) ? null : game.turn;
      case GamePhase.raisePending:
      case GamePhase.decision:
        final team = game.phase == GamePhase.decision
            ? game.decisionTeam!
            : game.pending!.team.other;
        if (game.phase == GamePhase.raisePending) {
          final seat = game.responder!;
          if (isHuman(seat) || opining) return null;
          return seat;
        }
        final seats = [
          for (var s = 0; s < 4; s++)
            if (teamOfSeat(s) == team) s,
        ];
        // A person on the team answers; otherwise the first bot does.
        if (seats.any(isHuman)) return null;
        return game.responder;
      case GamePhase.handOver:
      case GamePhase.gameOver:
        return null;
    }
  }

  void _snapshot(Frames frames, int delayMs) {
    talk.apply(game.events.skip(_seen));
    _seen = game.events.length;
    for (final s in humanSeats) {
      (frames[s] ??= []).add(viewFor(s, delayMs: delayMs));
    }
  }

  void _nextHand() {
    game.startNextHand();
    _ready.clear();
    _revealClosed = false;
    _botsRevealed = false;
  }

  /// Computer players decided whether to show their cards this hand.
  bool _botsRevealed = false;

  /// Chance that a computer player shows its cards after a hand worth 3+.
  static const botShowChance = 0.001;

  /// The computer players almost never show their cards (1 in 1000), and
  /// decide at once, so nobody waits for them.
  void _botsReveal(Frames frames) {
    if (_botsRevealed || !game.revealOpen || rules.isSlow) return;
    _botsRevealed = true;
    log.add(const {'t': 'bots-reveal'});
    for (var s = 0; s < 4; s++) {
      if (isHuman(s) || !game.canShow(s)) continue;
      if (_random.nextDouble() >= botShowChance) continue;
      game.showCards(s);
      log.add({'t': 'show', 's': s});
      _snapshot(frames, FrameDelays.move);
    }
  }

  void _applyLogged(Map<String, Object?> entry) {
    final t = entry['t'];
    if (t == 'draw') {
      // Marks a game that starts with the draw (see the constructor).
    } else if (t == 'pick') {
      _picks[entry['s']! as int] = entry['i']! as int;
      if (_picks.length == 4) _beginGame(_highestDraw());
    } else if (t == 'draw-end') {
      _beginGame(_closeDraw() ?? firstDealer);
    } else if (t == 'next') {
      _nextHand();
    } else if (t == 'show') {
      game.showCards(entry['s']! as int);
    } else if (t == 'ready') {
      _ready.add(entry['s']! as int);
    } else if (t == 'reveal-end') {
      _revealClosed = true;
    } else if (t == 'bots-reveal') {
      _botsRevealed = true;
    } else if (t == 'signal') {
      (_signals[_roundKey] ??= {})[entry['s']! as int] = entry['k']! as String;
    } else if (t == 'opine-end') {
      final key = _raiseKey;
      if (key != null) _opinionClosed.add(key);
    } else if (t == 'suggest') {
      _suggest(entry['s']! as int, entry['a']! as String);
    } else if (entry['t'] == 'forfeit') {
      if (_drawing) _beginGame(firstDealer);
      game.forfeit(teamOfSeat(entry['s']! as int));
    } else {
      game.apply(actionFromJson(entry));
    }
    log.add(entry);
  }
}

Map<String, Object?> actionToJson(GameAction a) => switch (a) {
  PlayCard(:final seat, :final card, :final covered) => {
    't': 'play',
    's': seat,
    'c': card.id,
    if (covered) 'x': true,
  },
  Raise(:final seat) => {'t': 'raise', 's': seat},
  Accept(:final seat) => {'t': 'accept', 's': seat},
  Fold(:final seat) => {'t': 'fold', 's': seat},
};

GameAction actionFromJson(Map<String, Object?> j) {
  final seat = j['s']! as int;
  return switch (j['t']) {
    'play' => PlayCard(
      seat,
      Card.parse(j['c']! as String),
      covered: j['x'] == true,
    ),
    'raise' => Raise(seat),
    'accept' => Accept(seat),
    'fold' => Fold(seat),
    _ => throw GameRuleError('unknown action ${j['t']}'),
  };
}

/// The signal a computer gives its partner, from the strengths of its cards:
/// "call", "help" or none.
String? botSignalFor(List<int> strengths, AiLevel level, Random random) {
  final s = [...strengths]..sort((a, b) => b.compareTo(a));
  if (s.isEmpty) return null;
  final best = s.first;
  final second = s.length > 1 ? s[1] : -1;
  if (best >= 10 && (s.length == 1 || second >= 9)) return 'call';
  if (best >= 12) {
    // Just the gato or the copas: no call, except a looser computer now and
    // then.
    final loose = switch (level) {
      AiLevel.easy => 0.35,
      AiLevel.medium => 0.15,
      _ => 0.0,
    };
    return random.nextDouble() < loose ? 'call' : null;
  }
  return best <= 6 ? 'help' : null;
}
