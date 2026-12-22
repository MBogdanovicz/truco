import 'dart:async';
import 'dart:math';

import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../data/ai_tournament_repository.dart';
import '../../data/hand_history.dart';
import '../../data/training_exams.dart';
import '../../domain/game/ai.dart';
import '../../domain/game/cards.dart';
import '../../domain/game/coach.dart';
import '../../domain/game/game_session.dart';
import '../../domain/game/personas.dart';
import '../../domain/game/rules.dart';
import '../../domain/game/table_view.dart';
import '../../domain/game/training.dart';
import '../../domain/game/truco_game.dart';
import '../../domain/scorekeeper/team.dart';
import 'dealer_draw.dart';
import 'frame_player.dart';
import 'game_table.dart';

/// Options chosen before a game against the computer.
class LocalGameSetup {
  const LocalGameSetup({
    required this.rules,
    required this.partnerLevel,
    required this.opponentLevel,
    required this.myName,
    this.coach = false,
    this.drawDealer = false,
    this.exam,
    this.people,
    this.aiTournamentMatch,
  });

  final TrucoRules rules;
  final AiLevel partnerLevel;
  final AiLevel opponentLevel;
  final String myName;

  /// "Modo professor": comments on the person's moves.
  final bool coach;

  /// Before the first game, everyone draws a card: the highest deals.
  final bool drawDealer;

  /// The Treinar exam of this level: winning the game passes it.
  final TrainingLevel? exam;

  /// Who sits at the table, when chosen (a tournament against the
  /// computer); otherwise drawn by level.
  final ({Persona partner, Persona right, Persona left})? people;

  /// This game is that match of the tournament against the computer: its
  /// result goes there, and there is no rematch.
  final int? aiTournamentMatch;
}

/// The human always sits at seat 0 (bottom); 1 is on the right, 2 (partner)
/// across, 3 on the left. Play goes 0 → 1 → 2 → 3, counter-clockwise.
const humanSeat = 0;

final localGameControllerProvider =
    NotifierProvider<LocalGameController, GameTableModel?>(
      LocalGameController.new,
    );

/// A game against three computer players on this device: a [GameSession]
/// (the same code the server runs for online games) whose frames are shown
/// one by one, so the bots' moves can be followed.
class LocalGameController extends Notifier<GameTableModel?> {
  final _random = Random();
  late final FramePlayer _player = FramePlayer(_show);
  LocalGameSetup? _setup;
  GameSession? _session;
  Map<Team, int> _wins = const {Team.a: 0, Team.b: 0};
  List<String> _names = const [];
  final _coach = const Coach();
  CoachTip? _tip;
  CoachTip? _hint;
  CoachReport _report = CoachReport();

  /// The decision a hint was worked out for, so it is computed once.
  String? _hintKey;

  /// The computer players at the table, by seat (null for the person).
  List<Persona?> _people = const [null, null, null, null];

  /// This game is a match of the tournament against the computer.
  bool get inAiTournament => _setup?.aiTournamentMatch != null;

  /// The tournament series this game belongs to, if any.
  int? get aiTournamentMatch => _setup?.aiTournamentMatch;

  /// How [seat] plays, e.g. "passa facão demais".
  String? styleOf(int seat) => _people[seat]?.blurb;

  /// The running game (tests read the engine through it).
  GameSession? get session => _session;

  /// Ends the moment to show cards after a hand worth 3+.
  Timer? _revealTimer;

  /// The computer that must answer a raise waits for the person's opinion
  /// (see [GameSession.opining]): counts down, then it answers alone.
  Timer? _opinionTimer;
  String? _opinionKey;
  int? _opinionLeft;

  void _stopOpinion() {
    _opinionTimer?.cancel();
    _opinionTimer = null;
    _opinionKey = null;
    _opinionLeft = null;
  }

  void _watchOpinion(TableView view) {
    final session = _session;
    final p = view.pending;
    if (session == null || p == null || !view.canSuggest || !session.opining) {
      if (_opinionKey != null) _stopOpinion();
      return;
    }
    final key = '${view.handNumber}-${p.toLevel}';
    if (key == _opinionKey) return;
    _stopOpinion();
    _opinionKey = key;
    // Counted in steps of a quarter second (of the game's speed).
    const step = 250;
    var left = GameSession.opinionWindow;
    void tick() {
      if (_session != session || _opinionKey != key) return;
      left -= step;
      if (left <= 0) {
        _stopOpinion();
        if (session.opining) _play(session.timeout());
        return;
      }
      final seconds = (left / 1000).ceil();
      if (seconds == _opinionLeft) return;
      _opinionLeft = seconds;
      final m = state;
      if (m != null) state = _model(m.view, busy: m.busy);
    }

    final period = _ms(step);
    _opinionTimer = Timer.periodic(
      period == Duration.zero ? const Duration(milliseconds: 1) : period,
      (_) => tick(),
    );
    _opinionLeft = (GameSession.opinionWindow / 1000).ceil();
  }

  /// Timers of the dealer draw (bots' picks, countdown, reveal).
  final List<Timer> _drawTimers = [];
  double _speed = 1;

  @override
  GameTableModel? build() {
    ref.onDispose(_player.dispose);
    ref.onDispose(() => _revealTimer?.cancel());
    ref.onDispose(_stopOpinion);
    ref.onDispose(_cancelDraw);
    return null;
  }

  /// Delays between frames are multiplied by this; tests may speed up.
  set speed(double value) {
    _speed = value;
    _player.speed = value;
  }

  void start(LocalGameSetup setup) {
    _setup = setup;
    _wins = _seriesWins() ?? const {Team.a: 0, Team.b: 0};
    // Who sits at the table: chosen (a tournament match) or drawn from the
    // players of each level, and the same ones for the rematches.
    final people =
        setup.people ??
        drawPersonas(setup.partnerLevel, setup.opponentLevel, _random);
    _people = [null, people.right, people.partner, people.left];
    _names = [
      setup.myName,
      people.right.name,
      people.partner.name,
      people.left.name,
    ];
    if (setup.drawDealer) {
      _startDraw();
    } else {
      _newGame();
    }
  }

  // ------------------------------------------------------ dealer draw --

  DealerDraw? get _draw => ref.read(dealerDrawProvider);
  set _draw(DealerDraw? d) => ref.read(dealerDrawProvider.notifier).set(d);

  Duration _ms(int ms) => Duration(milliseconds: (ms * _speed).round());

  void _cancelDraw() {
    for (final t in _drawTimers) {
      t.cancel();
    }
    _drawTimers.clear();
  }

  void _startDraw() {
    _cancelDraw();
    _revealTimer?.cancel();
    _player.reset();
    _session = null;
    state = null;
    final deck = [...fullDeck]..shuffle(_random);
    _draw = DealerDraw(names: _names, spread: deck.take(20).toList());
    // The computer players draw one by one.
    for (final seat in const [1, 2, 3]) {
      _drawTimers.add(
        Timer(_ms(600 * seat), () {
          final d = _draw;
          if (d == null || d.timedOut || d.picks.containsKey(seat)) return;
          _draw = d.copyWith(picks: {...d.picks, seat: _freeIndex(d)});
          _maybeReveal();
        }),
      );
    }
    _drawTimers.add(
      Timer.periodic(_ms(1000), (t) {
        final d = _draw;
        if (d == null || d.revealed || d.picks.containsKey(humanSeat)) {
          t.cancel();
          return;
        }
        final left = d.secondsLeft - 1;
        if (left > 0) {
          _draw = d.copyWith(secondsLeft: left);
          return;
        }
        // Nobody drew in time: the dealer is drawn by lot, as before.
        t.cancel();
        final dealer = _random.nextInt(4);
        _draw = d.copyWith(secondsLeft: 0, timedOut: true, dealer: dealer);
        _drawTimers.add(Timer(_ms(1800), () => _endDraw(dealer)));
      }),
    );
  }

  int _freeIndex(DealerDraw d) {
    final free = [
      for (var i = 0; i < d.spread.length; i++)
        if (!d.picks.containsValue(i)) i,
    ];
    return free[_random.nextInt(free.length)];
  }

  /// The person draws the card at [index] of the spread.
  void pickDealerCard(int index) {
    final d = _draw;
    if (d == null ||
        d.timedOut ||
        d.picks.containsKey(humanSeat) ||
        d.picks.containsValue(index)) {
      return;
    }
    _draw = d.copyWith(picks: {...d.picks, humanSeat: index});
    _maybeReveal();
  }

  void _maybeReveal() {
    final d = _draw;
    if (d == null || d.revealed || d.picks.length < 4) return;
    _drawTimers.add(
      Timer(_ms(500), () {
        final d = _draw;
        if (d == null || d.revealed) return;
        final dealer = d.highest();
        _draw = d.copyWith(dealer: dealer);
        _drawTimers.add(Timer(_ms(2800), () => _endDraw(dealer)));
      }),
    );
  }

  void _endDraw(int dealer) {
    _cancelDraw();
    if (_draw == null) return;
    _newGame(dealer: dealer);
    _draw = null;
  }

  /// The next game goes on as if it were the same one: the seat after
  /// whoever dealt the last hand deals.
  void rematch() {
    if (_setup == null) return;
    final last = _session?.game.dealer;
    _newGame(dealer: last == null ? null : (last + 1) % 4);
  }

  void _newGame({int? dealer}) {
    final setup = _setup!;
    final session = _session = GameSession(
      rules: setup.rules,
      seed: _random.nextInt(1 << 31),
      firstDealer: dealer ?? _random.nextInt(4),
      bots: [
        null,
        _people[1]?.level ?? setup.opponentLevel,
        _people[2]?.level ?? setup.partnerLevel,
        _people[3]?.level ?? setup.opponentLevel,
      ],
      random: _random,
      styles: [for (final p in _people) p?.style ?? BotStyle.neutral],
    );
    _revealTimer?.cancel();
    _stopOpinion();
    _player.reset();
    state = null;
    _tip = null;
    _hint = null;
    _hintKey = null;
    _report = CoachReport();
    _tournamentCounted = false;
    _saved = SavedGame(
      id: DateTime.now().microsecondsSinceEpoch.toString(),
      at: DateTime.now(),
      names: _names,
      rules: setup.rules,
      seed: session.seed,
      firstDealer: session.firstDealer,
      bots: session.bots,
      log: const [],
    );
    _show(session.viewFor(humanSeat), busy: true);
    _play(session.advance());
  }

  /// This game in the hand history ("Mãos salvas").
  SavedGame? _saved;

  void _record({bool force = false}) {
    final s = _session, saved = _saved;
    if (s == null || saved == null) return;
    // Only once something happened (or a hand is marked): a game left at
    // once isn't kept.
    if (s.log.isEmpty && !force) return;
    _saved = saved.copyWith(log: [...s.log]);
    ref.read(handHistoryProvider.notifier).save(_saved!);
  }

  /// The hand being played now, for "Marcar mão".
  int? get currentHand {
    final saved = _saved, s = _session;
    if (saved == null || s == null) return null;
    return saved.copyWith(log: [...s.log]).hands;
  }

  /// Whether the current hand is marked (the 🔖 lit at the table).
  bool get currentHandMarked {
    final saved = _saved, hand = currentHand;
    if (saved == null || hand == null) return false;
    final g = ref
        .read(handHistoryProvider)
        .where((g) => g.id == saved.id)
        .firstOrNull;
    return g?.marks.any((m) => m.hand == hand) ?? false;
  }

  /// Marks the current hand, or unmarks it if it was.
  void toggleMark() {
    final saved = _saved, hand = currentHand;
    if (saved == null || hand == null) return;
    if (currentHandMarked) {
      unmarkHand(hand);
    } else {
      markHand('');
    }
  }

  void unmarkHand(int hand) {
    final saved = _saved;
    if (saved == null) return;
    ref.read(handHistoryProvider.notifier).unmark(saved.id, hand);
  }

  /// Marks [hand] (the current one when not given) for review, with an
  /// optional note.
  void markHand(String note, {int? hand}) {
    _record(force: true);
    final saved = _saved;
    hand ??= currentHand;
    if (saved == null || hand == null) return;
    ref
        .read(handHistoryProvider.notifier)
        .mark(saved.id, HandMark(hand: hand, note: note.trim()));
    _saved = ref
        .read(handHistoryProvider)
        .firstWhere((g) => g.id == saved.id, orElse: () => saved);
  }

  void quit() {
    _cancelDraw();
    _draw = null;
    _revealTimer?.cancel();
    _stopOpinion();
    _player.reset();
    _session = null;
    state = null;
  }

  // ---------------------------------------------------- human actions --

  void playCard(Card card, {bool covered = false}) =>
      _act(PlayCard(humanSeat, card, covered: covered));

  /// "Mão de ferro": the human picks a face-down card by position.
  void playBlind(int index) => _human((s) => s.actBlind(humanSeat, index));

  /// "Mostrar cartas" after a hand worth 3+.
  void showCards() => _reveal((s) => s.show(humanSeat));

  /// Doesn't show the cards: the next hand comes at once.
  void skipShow() => _reveal((s) => s.pass(humanSeat));

  /// A signal to the partner (who plays before the person this round).
  void signal(String kind) {
    final s = _session;
    if (s == null || !(state?.view.canSignal ?? false)) return;
    try {
      _play(s.signal(humanSeat, kind));
    } on GameRuleError {
      return;
    }
  }

  /// Advice to the partner who must answer the raise.
  void suggest(String answer) {
    final s = _session;
    if (s == null || !(state?.view.canSuggest ?? false)) return;
    try {
      _play(s.suggest(humanSeat, answer));
    } on GameRuleError {
      return;
    }
  }

  void _reveal(Frames Function(GameSession s) action) {
    final s = _session;
    if (s == null || !(state?.view.canShow ?? false)) return;
    try {
      _play(action(s));
    } on GameRuleError {
      return;
    }
  }

  void raise() => _act(const Raise(humanSeat));
  void accept() => _act(const Accept(humanSeat));
  void fold() => _act(const Fold(humanSeat));

  /// Hides the professor's comment.
  void dismissTip() {
    _tip = null;
    _hint = null;
    final m = state;
    if (m != null) state = m.withoutTips();
  }

  bool get _coaching => _setup?.coach ?? false;

  void _act(GameAction action) {
    final s = _session;
    CoachTip? tip;
    if (s != null && _coaching && (state?.canAct ?? false)) {
      try {
        tip = _coach.review(s.game.viewFor(humanSeat), action);
      } on Object {
        tip = null;
      }
      _report.record(tip);
    }
    _human((s) => s.act(humanSeat, action), tip: tip);
  }

  void _human(Frames Function(GameSession s) action, {CoachTip? tip}) {
    final s = _session;
    if (s == null || !(state?.canAct ?? false)) return;
    final Frames frames;
    try {
      frames = action(s);
    } on GameRuleError {
      return;
    }
    _tip = tip;
    _hint = null;
    _play(frames);
  }

  /// True when the game waits for the person at seat 0.
  bool get waitingForHuman => state?.canAct ?? false;

  void _play(Frames frames) {
    // Saved and counted before any frame shows: the end-of-game panel
    // reads the series with this game in it.
    _record();
    _recordTournamentGame();
    final mine = frames[humanSeat] ?? const [];
    if (mine.isNotEmpty) _player.enqueue(mine);
  }

  /// In a tournament series: its games won by each side (the person is
  /// team a), so the end of the game shows the series, not the sitting.
  Map<Team, int>? _seriesWins() {
    final match = _setup?.aiTournamentMatch;
    final t = ref.read(aiTournamentProvider);
    if (match == null || t == null || match >= t.matches.length) return null;
    final m = t.matches[match];
    final mineA = m.a == 0;
    return {
      Team.a: mineA ? m.winsA : m.winsB,
      Team.b: mineA ? m.winsB : m.winsA,
    };
  }

  /// The tournament series ends at once on a 12 × 0.
  bool get _seriesShutoutEnds {
    final match = _setup?.aiTournamentMatch;
    final t = ref.read(aiTournamentProvider);
    if (match == null || t == null || match >= t.matches.length) return false;
    final m = t.matches[match];
    return m.shutoutEnds && m.bestOf > 1;
  }

  /// Games in the tournament series (1: a single game).
  int get _seriesBestOf {
    final match = _setup?.aiTournamentMatch;
    final t = ref.read(aiTournamentProvider);
    if (match == null || t == null || match >= t.matches.length) return 1;
    return t.matches[match].bestOf;
  }

  /// The game of a tournament series that this one is, already counted.
  bool _tournamentCounted = false;

  /// Counts the result in the tournament against the computer as soon as
  /// the game is decided, not when its last frame shows: leaving the table
  /// during the last animation must not lose it.
  void _recordTournamentGame() {
    final s = _session, match = _setup?.aiTournamentMatch;
    if (s == null || match == null || _tournamentCounted) return;
    if (s.game.phase != GamePhase.gameOver) return;
    _tournamentCounted = true;
    final us = teamOfSeat(humanSeat);
    ref
        .read(aiTournamentProvider.notifier)
        .recordMine(
          match,
          s.game.scores[us] ?? 0,
          s.game.scores[us.other] ?? 0,
          gameId: _saved?.id,
        );
  }

  void _show(TableView view, {bool busy = false}) {
    final before = state?.view.phase;
    if (view.phase == GamePhase.gameOver &&
        before != GamePhase.gameOver &&
        view.winner != null) {
      _wins =
          _seriesWins() ?? {..._wins, view.winner!: _wins[view.winner!]! + 1};
      final exam = _setup?.exam;
      _examResult = exam == null
          ? null
          : view.winner == teamOfSeat(humanSeat)
          ? '🎓 Você passou na prova do ${exam.lower}!'
          : 'Não foi dessa vez. Jogue de novo para passar na prova do '
                '${exam.lower}.';
      if (exam != null && view.winner == teamOfSeat(humanSeat)) {
        ref.read(trainingExamsProvider.notifier).pass(exam);
      }
    } else if (view.phase != GamePhase.gameOver) {
      _examResult = null;
    }
    if (!busy) _maybeHint(view);
    if (!busy && view.revealing) {
      _revealTimer?.cancel();
      final session = _session;
      final hand = view.handNumber;
      _revealTimer = Timer(
        Duration(
          milliseconds: (FrameDelays.revealWindow * _player.speed).round(),
        ),
        () {
          if (_session != session || session == null) return;
          if (!session.revealing || session.game.handNumber != hand) return;
          _play(session.timeout());
        },
      );
    }
    if (!busy) _watchOpinion(view);
    state = _model(view, busy: busy);
  }

  GameTableModel _model(TableView view, {required bool busy}) {
    return GameTableModel(
      view: view,
      secondsLeft: busy ? null : _opinionLeft,
      names: _names,
      wins: _wins,
      winsLabel: !inAiTournament
          ? 'Placar da noite'
          : _seriesBestOf > 1
          ? 'Série'
          : null,
      shutoutEndsSeries: _seriesShutoutEnds,
      personas: true,
      busy: busy,
      tip: _tip,
      hint: _hint,
      coachSummary: view.phase != GamePhase.gameOver ? null : _endNote(),
    );
  }

  /// "Passou na prova" (or not), shown when an exam game ends.
  String? _examResult;

  String? _endNote() {
    final parts = [?_examResult, if (_coaching) _report.summary()];
    return parts.isEmpty ? null : parts.join('\n\n');
  }

  /// Before the person answers a raise or decides a mão de onze, a word on
  /// what to weigh when the choice is close.
  void _maybeHint(TableView view) {
    final s = _session;
    if (s == null || !_coaching || !view.mustAnswer) return;
    if (view.phase != GamePhase.raisePending &&
        view.phase != GamePhase.decision) {
      return;
    }
    final key =
        '${view.handNumber}/${view.phase}/${view.stakeLevel}/'
        '${view.pending?.toLevel}/${view.rounds.length}';
    if (key == _hintKey) return;
    _hintKey = key;
    final live = s.game.viewFor(humanSeat);
    if (live.phase != view.phase) return;
    try {
      _hint = _coach.consider(live);
    } on Object {
      _hint = null;
    }
  }
}
