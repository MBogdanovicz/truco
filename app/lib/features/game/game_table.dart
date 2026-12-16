import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../data/game_prefs.dart';
import '../../domain/game/cards.dart' as deck;
import '../../domain/game/coach.dart';
import '../../domain/game/personas.dart';
import '../../domain/game/table_view.dart';
import '../../domain/game/truco_game.dart';
import '../../domain/scorekeeper/team.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import '../../ui/keep_screen_on.dart';
import '../../ui/theme/app_theme.dart';
import 'playing_card.dart';
import 'table_look.dart';
import 'table_shout.dart';

/// What a [GameTable] shows: the viewer's [TableView] plus who sits where.
class GameTableModel {
  const GameTableModel({
    required this.view,
    required this.names,
    required this.wins,
    this.busy = false,
    this.status,
    this.secondsLeft,
    this.tip,
    this.hint,
    this.coachSummary,
    this.spectator = false,
    this.personas = false,
    this.winsLabel = 'Placar da noite',
    this.shutoutEndsSeries = false,
    this.seriesLabel,
  });

  /// What the line under the score counts during the game ("Série"),
  /// when not [winsLabel] (an online tournament tells its series below the
  /// end panel, but still shows it at the top while playing).
  final String? seriesLabel;

  /// The label of the games-won line under the score, if any: a series is
  /// always shown, the sitting once a game was won.
  String? get barLabel {
    final label = seriesLabel ?? winsLabel;
    if (label == null) return null;
    if (label != 'Série' && (wins[Team.a] ?? 0) + (wins[Team.b] ?? 0) == 0) {
      return null;
    }
    return label;
  }

  /// A tournament series where a 12 × 0 ends it at once ("12 × 0 elimina"):
  /// the end of such a game says so instead of the series score.
  final bool shutoutEndsSeries;

  /// What [wins] counts: games of the sitting, or of a tournament series.
  /// Null: no score line (a single tournament game).
  final String? winsLabel;

  final TableView view;

  /// The computer players are [Persona]s: touching a name tells how they
  /// play.
  final bool personas;

  /// Someone watching (a tournament match): the end names the winners.
  final bool spectator;

  /// Names by absolute seat.
  final List<String> names;

  /// Games won by each team in this sitting.
  final Map<Team, int> wins;

  /// Moves are still being shown; the viewer can't act yet.
  final bool busy;

  /// Message over the table (e.g. "Reconectando…").
  final String? status;

  /// Time left for the move the game waits for (online games).
  final int? secondsLeft;

  /// "Modo professor": a comment on the viewer's last move.
  final CoachTip? tip;

  /// "Modo professor": what to weigh before a hard decision.
  final CoachTip? hint;

  /// "Modo professor": how the game went, shown when it ends.
  final String? coachSummary;

  bool get canAct => !busy && view.canAct;

  GameTableModel withoutTips() => GameTableModel(
    view: view,
    names: names,
    wins: wins,
    busy: busy,
    status: status,
    secondsLeft: secondsLeft,
    coachSummary: coachSummary,
    spectator: spectator,
    personas: personas,
    winsLabel: winsLabel,
    shutoutEndsSeries: shutoutEndsSeries,
    seriesLabel: seriesLabel,
  );
}

/// What the viewer can do at the table.
class GameTableActions {
  const GameTableActions({
    required this.playCard,
    required this.playBlind,
    required this.raise,
    required this.accept,
    required this.fold,
    required this.onLeave,
    this.onRematch,
    this.rematchLabel = 'Revanche',
    this.gameOverExtra,
    this.onDismissTip,
    this.onShowCode,
    this.onInfo,
    this.onMark,
    this.marked = false,
    this.showCards,
    this.skipShow,
    this.suggest,
    this.signal,
  });

  final void Function(deck.Card card, {bool covered}) playCard;
  final void Function(int index) playBlind;
  final VoidCallback raise;
  final VoidCallback accept;
  final VoidCallback fold;

  /// The close button (the screen confirms if a game is on).
  final VoidCallback onLeave;
  final Future<void> Function()? onRematch;
  final String rematchLabel;

  /// E.g. "Esperando o anfitrião…" in an online room.
  final String? gameOverExtra;

  /// Closes the professor's comment.
  final VoidCallback? onDismissTip;

  /// Online rooms: shows the room code (to call someone in).
  final VoidCallback? onShowCode;

  /// "Treinar": reopens the situation (or the answer) popup.
  final VoidCallback? onInfo;

  /// "Marcar mão": keeps this hand for review in "Mãos salvas" (or lets it
  /// go, when [marked]).
  final VoidCallback? onMark;
  final bool marked;

  /// "Mostrar cartas" after a hand worth 3+, and passing on it.
  final VoidCallback? showCards;
  final VoidCallback? skipShow;

  /// Advice to the partner who must answer a raise ("accept", "fold" or
  /// "raise"); the partner decides.
  final void Function(String answer)? suggest;

  /// A signal to the partner who plays before the viewer in the round:
  /// "call" (chamar o jogo) or "help".
  final void Function(String kind)? signal;
}

/// The card table: the viewer at the bottom, partner on top, opponents at
/// the sides. Used for games on this device and online.
class GameTable extends StatefulWidget {
  const GameTable({super.key, required this.model, required this.actions});

  final GameTableModel model;
  final GameTableActions actions;

  @override
  State<GameTable> createState() => _GameTableState();
}

class _GameTableState extends State<GameTable> with TickerProviderStateMixin {
  bool _cover = false;

  /// A card being played: it goes from the player's hand to its place on
  /// the table, one flight for each screen position.
  late final _flights = [
    for (var i = 0; i < 4; i++)
      AnimationController(
        vsync: this,
        duration: const Duration(milliseconds: 280),
        value: 1,
      ),
  ];

  /// The cards on the table, as hand-round-seat, to see which one is new.
  Set<String> _playKeys(TableView view) {
    final current = view.currentPlays.isNotEmpty;
    final round = current ? view.rounds.length : view.rounds.length - 1;
    return {
      for (final p in view.tablePlays) '${view.handNumber}-$round-${p.seat}',
    };
  }

  void _flyNewPlays(TableView was) {
    if (WidgetsBinding
        .instance
        .platformDispatcher
        .accessibilityFeatures
        .disableAnimations) {
      return;
    }
    final before = _playKeys(was);
    final round = v.currentPlays.isNotEmpty
        ? v.rounds.length
        : v.rounds.length - 1;
    for (final p in v.tablePlays) {
      if (before.contains('${v.handNumber}-$round-${p.seat}')) continue;
      _flights[pos(p.seat)].forward(from: 0);
    }
  }

  /// Dealing a new hand: the cards fly from the deck to each seat, one at a
  /// time, starting after the dealer. Short enough to end before the first
  /// computer plays.
  late final AnimationController _deal = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 800),
    value: 1,
  )..addListener(_onDeal);
  static const _dealStagger = 0.0625, _dealFlight = 0.28;
  int _dealtSoFar = 12;

  /// The seat the [i]th card dealt goes to (one each, three times round).
  int _dealSeat(int i) => (v.dealer + 1 + i) % 4;
  double _dealStart(int i) => i * _dealStagger;

  int get _dealtNow => _deal.isAnimating
      ? [
          for (var i = 0; i < 12; i++)
            if (_dealStart(i) + _dealFlight <= _deal.value) i,
        ].length
      : 12;

  /// Cards that reached [seat] so far (3 when not dealing).
  int _dealtTo(int seat) {
    if (!_deal.isAnimating) return 3;
    final n = _dealtNow;
    return [
      for (var i = 0; i < n; i++)
        if (_dealSeat(i) == seat) i,
    ].length;
  }

  void _onDeal() {
    final n = _dealtNow;
    if (n != _dealtSoFar) setState(() => _dealtSoFar = n);
  }

  void _startDeal() {
    if (WidgetsBinding
        .instance
        .platformDispatcher
        .accessibilityFeatures
        .disableAnimations) {
      return;
    }
    _dealtSoFar = 0;
    _deal.forward(from: 0).whenComplete(() {
      if (mounted) setState(() => _dealtSoFar = 12);
    });
  }

  /// A hand just dealt: nothing played or called yet.
  bool get _freshHand =>
      v.phase != GamePhase.gameOver &&
      v.phase != GamePhase.handOver &&
      v.rounds.isEmpty &&
      v.currentPlays.isEmpty &&
      v.handCounts.every((c) => c == 3);

  /// The round in which the viewer tapped the deck to bring it above the cards played.
  String? _pileUpFor;
  String get _roundKey => '${v.handNumber}-${v.rounds.length}';

  /// The comic balloon being shown, if any.
  String? _shout;
  int _shoutId = 0;

  /// The raise the last balloon was for (hand, seat, level).
  String? _shoutedFor;

  /// Balloons shown in this match, and the hand they were counted up to
  /// (a lower hand number means a new match).
  int _shouts = 0;
  int _shoutsHand = 0;

  /// The end-of-game panel waits a moment, so the last card can be seen.
  bool _endReady = false;
  Timer? _endTimer;
  static const _endDelay = Duration(milliseconds: 2500);

  @override
  void initState() {
    super.initState();
    _checkShout();
    // Opened on a finished game: nothing to wait for.
    _endReady = v.phase == GamePhase.gameOver;
    if (_freshHand) _startDeal();
  }

  @override
  void didUpdateWidget(GameTable old) {
    super.didUpdateWidget(old);
    _checkShout();
    // A new hand, or a new game (a rematch may start at the same hand
    // number the last game ended on).
    final was = old.model.view;
    _flyNewPlays(was);
    if (_freshHand &&
        (v.handNumber != was.handNumber ||
            was.phase == GamePhase.gameOver ||
            was.rounds.isNotEmpty ||
            was.currentPlays.isNotEmpty)) {
      _startDeal();
    }
    final over = v.phase == GamePhase.gameOver;
    final wasOver = old.model.view.phase == GamePhase.gameOver;
    if (over && !wasOver) {
      _endReady = false;
      _endTimer?.cancel();
      _endTimer = Timer(_endDelay, () {
        if (mounted) setState(() => _endReady = true);
      });
    } else if (!over) {
      _endTimer?.cancel();
      _endReady = false;
    }
  }

  @override
  void dispose() {
    _deal.dispose();
    for (final f in _flights) {
      f.dispose();
    }
    _endTimer?.cancel();
    super.dispose();
  }

  /// Sometimes shouts when someone calls truco or raises: at tense
  /// moments, at most [maxShoutsPerMatch] times a match.
  void _checkShout() {
    if (v.handNumber < _shoutsHand) _shouts = 0;
    _shoutsHand = v.handNumber;
    final p = v.pending;
    if (p == null || p.refusedBy != null) return;
    final key = '${v.handNumber}-${p.seat}-${p.toLevel}';
    if (key == _shoutedFor) return;
    _shoutedFor = key;
    final event = switch (p.toLevel) {
      1 => ShoutEvent.truco,
      2 => ShoutEvent.seis,
      3 => ShoutEvent.nove,
      _ => ShoutEvent.doze,
    };
    final text = shoutForRaise(
      event: event,
      tense: isTenseRaise(
        scoreA: v.scores[Team.a] ?? 0,
        scoreB: v.scores[Team.b] ?? 0,
        toLevel: p.toLevel,
        stakes: v.rules.stakes,
        target: v.rules.targetScore,
      ),
      shoutsSoFar: _shouts,
    );
    if (text == null) return;
    _shouts++;
    _shout = text;
    _shoutId++;
  }

  GameTableModel get m => widget.model;
  TableView get v => widget.model.view;
  GameTableActions get a => widget.actions;

  /// Screen position of a seat: 0 bottom (viewer), 1 right, 2 top, 3 left.
  int pos(int seat) => (seat - v.me + 4) % 4;
  int seatAt(int position) => (v.me + position) % 4;

  @override
  Widget build(BuildContext context) {
    final felt = TableLookScope.of(context).felt;
    return KeepScreenOn(
      child: Scaffold(
        backgroundColor: felt.dark,
        body: DecoratedBox(
          decoration: BoxDecoration(
            gradient: RadialGradient(
              radius: 1.1,
              colors: [felt.light, felt.dark],
            ),
          ),
          child: SafeArea(
            child: Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 820),
                child: Column(
                  children: [
                    _TopBar(
                      view: v,
                      series: m.barLabel == null
                          ? null
                          : (
                              m.barLabel == 'Série' ? 'Série' : 'Partidas',
                              '${m.wins[v.team]} × ${m.wins[v.team.other]}',
                            ),
                      onBack: a.onLeave,
                      onShowCode: a.onShowCode,
                      onInfo: a.onInfo,
                      onMark: a.onMark,
                      marked: a.marked,
                    ),
                    Expanded(child: _table()),
                    if (m.tip != null) _tip(m.tip!),
                    if (m.hint != null) _tip(m.hint!),
                    _actions(),
                    _hand(),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  // ------------------------------------------------------------ professor --

  Widget _tip(CoachTip tip) => Padding(
    padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
    child: Material(
      color: tip.good
          ? const Color(0xFF2E7D32)
          : tip.isHint
          ? const Color(0xFFE3F0FF)
          : const Color(0xFFFFF3C4),
      borderRadius: BorderRadius.circular(12),
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: a.onDismissTip,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(12, 8, 8, 8),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                tip.good
                    ? '👏'
                    : tip.isHint
                    ? '🤔'
                    : '💡',
                style: const TextStyle(fontSize: 18),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  said(context, tip.text),
                  style: TextStyle(
                    color: tip.good
                        ? Colors.white
                        : tip.isHint
                        ? const Color(0xFF0D2A4D)
                        : const Color(0xFF4A3B00),
                    fontSize: 14,
                    height: 1.25,
                  ),
                ),
              ),
              Icon(
                Icons.close,
                size: 18,
                color: tip.good ? Colors.white70 : const Color(0xFF8A7A30),
              ),
            ],
          ),
        ),
      ),
    ),
  );

  // -------------------------------------------------------------- table --

  Widget _table() {
    final plays = v.tablePlays;
    final lastRound = v.currentPlays.isEmpty && v.showLastRound
        ? (v.rounds.isEmpty ? null : v.rounds.last)
        : null;
    return LayoutBuilder(
      builder: (context, c) {
        final cw = (c.maxWidth / 6).clamp(44.0, 88.0).toDouble();
        final small = (cw * 0.42).clamp(20.0, 34.0).toDouble();
        final active = _activeSeat();
        Widget badge(int position) {
          final seat = seatAt(position);
          return _SeatBadge(
            dealt: _dealtTo(seat),
            model: m,
            seat: seat,
            position: position,
            active: active == seat,
            backWidth: small,
            revealWidth: cw * 0.7,
          );
        }

        Widget play(PlayView p) => p.card == null
            ? CardBack(width: cw)
            : p.covered
            ? _CoveredPlay(
                key: ValueKey('cov-${v.handNumber}-${p.card!.id}'),
                card: p.card!,
                width: cw,
              )
            : PlayingCardView(
                card: p.card!,
                width: cw,
                manilha: v.rules.isManilha(p.card!, vira: v.vira),
                highlighted:
                    lastRound != null &&
                    !lastRound.tied &&
                    lastRound.topSeat == p.seat,
                dimmed: lastRound != null && lastRound.topSeat != p.seat,
              );

        // Tapped, the whole pile (the vira always under the deck, never
        // to be taken for a card played) comes above the cards played,
        // until the round ends.
        final pileUp = _pileUpFor == _roundKey && v.vira != null;
        final pile = LayoutId(
          id: _Spot.deck,
          child: GestureDetector(
            key: const ValueKey('deck-pile'),
            behavior: HitTestBehavior.opaque,
            onTap: v.vira == null
                ? null
                : () => setState(() => _pileUpFor = pileUp ? null : _roundKey),
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: _DeckPile(
                // Turned up once the cards are dealt.
                vira: _deal.isAnimating ? null : v.vira,
                width: cw * 0.85,
                handValue: v.handValue,
              ),
            ),
          ),
        );

        return Stack(
          clipBehavior: Clip.none,
          children: [
            CustomMultiChildLayout(
              delegate: _TableLayout(
                cardWidth: cw,
                deal: _deal,
                flights: _flights,
                dealt: [
                  for (var i = 0; i < 12; i++)
                    (pos(_dealSeat(i)), _dealStart(i), _dealFlight),
                ],
              ),
              children: [
                for (var p = 0; p < 4; p++)
                  LayoutId(id: _Spot.values[p], child: badge(p)),
                if (!pileUp) pile,
                for (final p in plays)
                  LayoutId(
                    id: _Spot.values[4 + pos(p.seat)],
                    child: _Flying(
                      flight: _flights[pos(p.seat)],
                      // From the small cards in the others' hands.
                      from: pos(p.seat) == 0 ? 1 : small / cw,
                      child: play(p),
                    ),
                  ),
                if (pileUp) pile,
                if (_deal.isAnimating) ..._dealing(small),
              ],
            ),
            Positioned(
              right: 10,
              top: 10,
              child: _RoundDots(rounds: v.rounds, myTeam: v.team),
            ),
            if (_shout != null)
              Align(
                // Above the middle, so the call's label stays visible.
                alignment: const Alignment(0, -0.5),
                child: TableShout(
                  key: ValueKey(_shoutId),
                  text: said(context, _shout!),
                  onDone: () {
                    if (mounted) setState(() => _shout = null);
                  },
                ),
              ),
            if (v.toast != null || m.status != null)
              Center(
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 18,
                    vertical: 10,
                  ),
                  decoration: BoxDecoration(
                    color: Colors.black.withValues(alpha: 0.7),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Text(
                    said(context, m.status ?? v.toast!),
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ),
            if (v.phase == GamePhase.gameOver && !m.busy && _endReady)
              _gameOver(),
          ],
        );
      },
    );
  }

  /// The cards in the air while dealing, flying from the deck to each
  /// seat (the viewer's go down to the hand, below the table); placed by
  /// [_TableLayout].
  List<Widget> _dealing(double width) => [
    for (var i = 0; i < 12; i++)
      // Not landed yet (the ones still to leave show nothing).
      if (_deal.value < _dealStart(i) + _dealFlight)
        LayoutId(
          id: 'deal$i',
          child: IgnorePointer(
            child: AnimatedBuilder(
              animation: _deal,
              builder: (context, child) => _deal.value < _dealStart(i)
                  ? const SizedBox.shrink()
                  : Transform.rotate(
                      angle:
                          (1 -
                              ((_deal.value - _dealStart(i)) / _dealFlight)
                                  .clamp(0.0, 1.0)) *
                          (i.isEven ? 0.6 : -0.6),
                      child: child,
                    ),
              child: CardBack(width: width),
            ),
          ),
        ),
  ];

  int? _activeSeat() => switch (v.phase) {
    GamePhase.playing => v.turn,
    GamePhase.raisePending => v.mustAnswer ? v.me : nextSeat(v.pending!.seat),
    GamePhase.decision =>
      v.mustAnswer
          ? v.me
          : (teamOfSeat(nextSeat(v.dealer)) == v.decisionTeam
                ? nextSeat(v.dealer)
                : nextSeat(nextSeat(v.dealer))),
    _ => null,
  };

  Widget _gameOver() {
    final watching = m.spectator && v.winner != null;
    // Watching: the winners' side of the score comes first.
    final side = watching ? v.winner! : v.team;
    final won = watching || v.winner == v.team;
    final ours = v.scoreOf(side), theirs = v.scoreOf(side.other);
    final shutout = ours == 0 || theirs == 0;
    final winners = watching
        ? [
            for (var s = 0; s < 4; s++)
              if (teamOfSeat(s) == side) m.names[s],
          ].join(' e ')
        : null;
    return Container(
      color: Colors.black.withValues(alpha: 0.45),
      alignment: Alignment.center,
      padding: const EdgeInsets.all(24),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 360),
        child: Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: const Color(0xFFFFFDF7),
            borderRadius: BorderRadius.circular(20),
          ),
          child: DefaultTextStyle.merge(
            style: const TextStyle(color: Colors.black87),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  winners != null
                      ? '$winners venceram!'
                      : won
                      ? 'Vocês venceram!'
                      : 'Eles venceram',
                  style: Theme.of(context).textTheme.headlineSmall
                      ?.copyWith(color: Colors.black),
                ),
                const SizedBox(height: 8),
                Text(
                  '$ours × $theirs'
                  '${v.forfeited != null
                      ? '\n${v.forfeited == side ? 'A dupla saiu do jogo: W.O.' : 'Vitória por W.O.: a outra dupla saiu.'}'
                      : shutout
                      ? (won ? '\nDoze a zero! Pra baixo da mesa!' : '\nDoze a zero… pra baixo da mesa!')
                      : ''}'
                  '${m.winsLabel == null
                      ? ''
                      : shutout && m.shutoutEndsSeries && v.forfeited == null
                      ? '\nSérie encerrada pelo 12 × 0. ${winners != null
                            ? 'Eles levam.'
                            : won
                            ? 'Vocês levam!'
                            : 'Eles levam.'}'
                      : '\n${m.winsLabel}: ${m.wins[side]} × ${m.wins[side.other]}'}',
                  textAlign: TextAlign.center,
                ),
                if (m.coachSummary != null) ...[
                  const SizedBox(height: 12),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFF3C4),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      said(context, '🎓 Professor\n${m.coachSummary}'),
                      style: const TextStyle(
                        color: Color(0xFF4A3B00),
                        height: 1.3,
                      ),
                    ),
                  ),
                ],
                if (a.gameOverExtra != null) ...[
                  const SizedBox(height: 8),
                  Text(a.gameOverExtra!, textAlign: TextAlign.center),
                ],
                const SizedBox(height: 16),
                if (a.onRematch != null)
                  SizedBox(
                    width: double.infinity,
                    child: AppButton(
                      label: a.rematchLabel,
                      onPressed: a.onRematch,
                    ),
                  ),
                const SizedBox(height: 4),
                AppTextButton(label: 'Sair', onPressed: a.onLeave),
              ],
            ),
          ),
        ),
      ),
    );
  }

  // ------------------------------------------------------------ actions --

  Widget _actions() {
    final mine = m.canAct;
    final buttons = <Widget>[];
    String? prompt;

    switch (v.phase) {
      case GamePhase.decision:
        const label = 'Mão de onze';
        if (mine) {
          prompt =
              '$label! Vale ${v.rules.decisionHandValue}. Jogar ou correr? '
              'Correndo, eles levam ${v.rules.baseValue}.';
          buttons.addAll([
            _ActionButton('Jogar', AppColors.gold, a.accept),
            _ActionButton('Correr', Colors.white24, a.fold),
          ]);
        } else if (!m.busy) {
          prompt = v.decisionTeam == v.team
              ? '$label: decidindo…'
              : '$label: eles estão decidindo…';
        }
      case GamePhase.raisePending:
        final p = v.pending!;
        final asked = v.rules.stakes[p.toLevel];
        if (mine) {
          prompt =
              '${m.names[p.seat]} pediu '
              '${v.rules.raiseName(p.toLevel - 1).toLowerCase()} (vale $asked)';
          buttons.addAll([
            _ActionButton('Aceitar', AppColors.gold, a.accept),
            _ActionButton('Correr', Colors.white24, a.fold),
            if (p.toLevel + 1 < v.rules.stakes.length)
              _ActionButton(
                '${v.rules.raiseName(p.toLevel)}!',
                AppColors.red,
                a.raise,
              ),
          ]);
        } else if (!m.busy) {
          // Only the player on turn answers (never the partner for them).
          final answerer = teamOfSeat(v.turn) != p.team
              ? v.turn
              : nextSeat(v.turn);
          final ours = answerer != v.me && teamOfSeat(answerer) == v.team;
          prompt = ours
              ? '${m.names[answerer]} decide. Sua opinião:'
              : 'Esperando a resposta…';
          if (ours && v.canSuggest && a.suggest != null) {
            buttons.addAll([
              _ActionButton('Joga', AppColors.gold, () => a.suggest!('accept')),
              _ActionButton('Corre', Colors.white24, () => a.suggest!('fold')),
              if (p.toLevel + 1 < v.rules.stakes.length)
                _ActionButton(
                  '${v.rules.raiseName(p.toLevel)}!',
                  AppColors.red,
                  () => a.suggest!('raise'),
                ),
            ]);
          } else if (ours) {
            prompt = '${m.names[answerer]} decide…';
          }
        }
      case GamePhase.playing:
        if (mine) {
          if (v.canRaise) {
            buttons.add(
              _ActionButton(
                '${v.rules.raiseName(v.stakeLevel)}!',
                AppColors.red,
                a.raise,
              ),
            );
          }
          if (v.canCover) {
            buttons.add(
              _ActionButton(
                _cover ? 'Coberta: sim' : 'Jogar coberta',
                _cover ? AppColors.gold : Colors.white24,
                () => setState(() => _cover = !_cover),
              ),
            );
          }
          prompt = v.iron ? 'Sua vez: escolha uma carta às cegas.' : 'Sua vez.';
          if (v.partnerSignal == 'call') {
            prompt = '$prompt ${m.names[partnerOf(v.me)]} chamou o jogo.';
          }
        } else if (v.canSignal && a.signal != null && !m.busy) {
          prompt = 'Sinal para ${m.names[partnerOf(v.me)]}:';
          buttons.addAll([
            _ActionButton(
              'Chamar o jogo',
              Colors.white24,
              () => a.signal!('call'),
            ),
            _ActionButton('Me ajuda', Colors.white24, () => a.signal!('help')),
          ]);
        } else if (v.mySignal != null && !m.busy) {
          // The viewer's own cards don't move: a word says what they did.
          prompt = v.mySignal == 'call'
              ? 'Você chamou o jogo.'
              : 'Você pediu ajuda ao parceiro.';
        }
      case GamePhase.handOver:
        if (v.canShow && !m.busy) {
          prompt = 'Quer mostrar suas cartas?';
          buttons.addAll([
            if (a.showCards != null)
              _ActionButton('Mostrar cartas', AppColors.gold, a.showCards!),
            if (a.skipShow != null)
              _ActionButton('Não', Colors.white24, a.skipShow!),
          ]);
        }
      case GamePhase.gameOver:
        break;
    }

    final left = m.secondsLeft;
    if (left != null && !m.busy) {
      final active = _activeSeat();
      if (prompt == null && v.phase == GamePhase.playing && active != null) {
        prompt = 'Vez de ${m.names[active]}';
      }
      if (prompt != null) prompt = '$prompt  ⏱ ${timeLeftLabel(left)}';
    }

    return AnimatedSize(
      duration: const Duration(milliseconds: 150),
      child: Padding(
        padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (prompt != null)
              Padding(
                padding: const EdgeInsets.only(bottom: 6),
                child: Text(
                  prompt,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            if (buttons.isNotEmpty)
              Wrap(
                spacing: 8,
                runSpacing: 8,
                alignment: WrapAlignment.center,
                children: buttons,
              ),
          ],
        ),
      ),
    );
  }

  // --------------------------------------------------------------- hand --

  Widget _hand() {
    final canPlay = m.canAct && v.myTurn;
    return LayoutBuilder(
      builder: (context, c) {
        final screenH = MediaQuery.sizeOf(context).height;
        // A bit smaller than the room allows, to leave the table room for
        // the cards played and the deck between them.
        final cw = (c.maxWidth / 4.4)
            .clamp(56.0, 104.0)
            .clamp(0.0, screenH * 0.105)
            .toDouble();
        final count = min(v.handCounts[v.me], _dealtTo(v.me));
        return Padding(
          padding: const EdgeInsets.fromLTRB(8, 6, 8, 12),
          child: SizedBox(
            height: cw / cardAspect + 12,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                for (var i = 0; i < count; i++)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: _TapCard(
                      key: i < v.hand.length && !v.iron
                          ? ValueKey('my-card-${v.hand[i].id}')
                          : null,
                      enabled: canPlay,
                      onTap: () {
                        if (v.iron) {
                          a.playBlind(i);
                        } else {
                          a.playCard(v.hand[i], covered: _cover);
                        }
                        setState(() => _cover = false);
                      },
                      child: v.iron || i >= v.hand.length
                          ? CardBack(width: cw, label: '?')
                          : PlayingCardView(
                              card: v.hand[i],
                              width: cw,
                              manilha: v.rules.isManilha(
                                v.hand[i],
                                vira: v.vira,
                              ),
                            ),
                    ),
                  ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _TapCard extends StatelessWidget {
  const _TapCard({
    super.key,
    required this.enabled,
    required this.onTap,
    required this.child,
  });

  final bool enabled;
  final VoidCallback onTap;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return AnimatedSlide(
      duration: const Duration(milliseconds: 150),
      offset: Offset(0, enabled ? -0.06 : 0),
      child: GestureDetector(onTap: enabled ? onTap : null, child: child),
    );
  }
}

class _ActionButton extends StatelessWidget {
  const _ActionButton(this.label, this.color, this.onTap);

  final String label;
  final Color color;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final dark = color == AppColors.gold;
    return Material(
      color: color,
      borderRadius: BorderRadius.circular(999),
      child: InkWell(
        borderRadius: BorderRadius.circular(999),
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 11),
          child: Text(
            label,
            style: TextStyle(
              color: dark ? Colors.black : Colors.white,
              fontWeight: FontWeight.w800,
              fontSize: 16,
            ),
          ),
        ),
      ),
    );
  }
}

// ------------------------------------------------------------- top bar --

class _TopBar extends StatelessWidget {
  const _TopBar({
    required this.view,
    required this.onBack,
    this.series,
    this.onShowCode,
    this.onInfo,
    this.onMark,
    this.marked = false,
  });

  final TableView view;
  final VoidCallback onBack;

  /// Games won so far in the series (or the sitting): a label ("Série",
  /// "Partidas") and the score, e.g. "1 × 0", ours first.
  final (String, String)? series;
  final VoidCallback? onShowCode;
  final VoidCallback? onInfo;
  final VoidCallback? onMark;
  final bool marked;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(4, 4, 12, 0),
      child: Row(
        children: [
          IconButton(
            onPressed: onBack,
            icon: const Icon(Icons.close, color: Colors.white),
            tooltip: 'Sair',
          ),
          Expanded(
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  _ScorePill('Nós', view.scoreOf(view.team), AppColors.teamA),
                  if (series case (final label, final score))
                    _SeriesChip(label: label, score: score)
                  else
                    const SizedBox(width: 8),
                  _ScorePill(
                    'Eles',
                    view.scoreOf(view.team.other),
                    AppColors.teamB,
                  ),
                ],
              ),
            ),
          ),
          if (onShowCode != null)
            IconButton(
              onPressed: onShowCode,
              icon: const Icon(Icons.tag, color: Colors.white),
              tooltip: 'Código da sala',
            ),
          if (onMark != null)
            IconButton(
              key: const ValueKey('mark-hand'),
              onPressed: onMark,
              icon: Icon(
                marked ? Icons.bookmark : Icons.bookmark_add_outlined,
                color: marked ? AppColors.gold : Colors.white,
              ),
              tooltip: marked ? 'Desmarcar a mão' : 'Marcar a mão',
            ),
          if (onInfo != null)
            IconButton(
              key: const ValueKey('training-info'),
              onPressed: onInfo,
              icon: const Icon(Icons.school_outlined, color: Colors.white),
              tooltip: 'Situação',
            ),
          IconButton(
            onPressed: () => context.push('/jogo/regras', extra: view.rules),
            icon: const Icon(Icons.help_outline, color: Colors.white),
            tooltip: 'Regras',
          ),
        ],
      ),
    );
  }
}

/// Games won in the series (or the sitting), between the two scores:
/// "Série" over "1 × 0".
class _SeriesChip extends StatelessWidget {
  const _SeriesChip({required this.label, required this.score});

  final String label;
  final String score;

  @override
  Widget build(BuildContext context) {
    return Container(
      key: const ValueKey('series-score'),
      margin: const EdgeInsets.symmetric(horizontal: 6),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 2),
      decoration: BoxDecoration(
        color: Colors.black26,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: Colors.white24),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            label.toUpperCase(),
            style: const TextStyle(
              color: Colors.white70,
              fontSize: 9,
              fontWeight: FontWeight.w700,
              letterSpacing: 0.8,
              height: 1.2,
            ),
          ),
          Text(
            score,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 15,
              fontWeight: FontWeight.w800,
              height: 1.15,
            ),
          ),
        ],
      ),
    );
  }
}

class _ScorePill extends StatelessWidget {
  const _ScorePill(this.label, this.score, this.color);

  final String label;
  final int score;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        '$label  $score',
        style: const TextStyle(
          color: Colors.white,
          fontWeight: FontWeight.w800,
          fontSize: 16,
        ),
      ),
    );
  }
}

// --------------------------------------------------------------- seats --

class _SeatBadge extends StatelessWidget {
  const _SeatBadge({
    this.dealt = 3,
    required this.model,
    required this.seat,
    required this.position,
    required this.active,
    required this.backWidth,
    required this.revealWidth,
  });

  final GameTableModel model;
  final int seat;

  /// Cards that reached this seat while dealing (3 once dealt).
  final int dealt;

  /// 0 bottom (viewer), 1 right, 2 top (partner), 3 left.
  final int position;
  final bool active;
  final double backWidth;

  /// Size of the partner's cards when shown because a decision depends on
  /// them (as big as the vira, to catch the eye).
  final double revealWidth;

  @override
  Widget build(BuildContext context) {
    final v = model.view;
    final said = v.speech[seat];
    // The pé (last to play this round) gets an orange tag and outline.
    final foot = v.foot == seat && v.phase != GamePhase.gameOver;
    // Cards shown after the hand ("Mostrar cartas"), or the partner's
    // cards we may see, face up in their hand.
    final showedAll = v.shown[seat];
    final shown =
        (showedAll ?? (position == 2 ? (v.partnerHand ?? const []) : const []))
            .take(dealt)
            .toList();
    final big =
        showedAll != null ||
        (shown.isNotEmpty &&
            (v.partnerShownForRaise || v.phase == GamePhase.decision));
    final hidden = max(0, min(v.handCounts[seat], dealt) - shown.length);
    final persona = model.personas ? personaNamed(model.names[seat]) : null;
    final badge = Container(
      padding: const EdgeInsets.fromLTRB(10, 3, 4, 3),
      decoration: BoxDecoration(
        color: active ? AppColors.gold : Colors.black38,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(
          color: foot ? AppColors.orange : Colors.transparent,
          width: 2,
        ),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            model.names[seat],
            style: TextStyle(
              color: active ? Colors.black : Colors.white,
              fontWeight: FontWeight.w700,
              fontSize: 13,
            ),
          ),
          if (foot)
            Container(
              key: ValueKey('foot-$seat'),
              margin: const EdgeInsets.only(left: 6),
              padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 1),
              decoration: BoxDecoration(
                color: AppColors.orange,
                borderRadius: BorderRadius.circular(999),
              ),
              child: const Text(
                'PÉ',
                style: TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w900,
                  fontSize: 11,
                ),
              ),
            )
          else
            const SizedBox(width: 6),
        ],
      ),
    );
    final name = persona == null
        ? badge
        : GestureDetector(
            key: ValueKey('persona-$seat'),
            onTap: () => showAppToast(
              context,
              '${persona.name} (${persona.level.label.toLowerCase()}): '
              '${persona.blurb}.',
            ),
            child: badge,
          );
    // A signal, seen by everyone as at a real table: "help" in words,
    // "call" as the cards being pulled in.
    final signal = position == 0 ? null : v.signals[seat];
    final text = signal == 'help' ? 'Por favor, me ajuda! 🙏' : said;
    final bubble = text == null
        ? null
        : Container(
            margin: const EdgeInsets.symmetric(vertical: 4),
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Text(
              text,
              style: const TextStyle(
                color: Colors.black,
                fontWeight: FontWeight.w800,
              ),
            ),
          );
    Widget cards = Row(
      key: ValueKey('hand-$seat'),
      mainAxisSize: MainAxisSize.min,
      children: [
        for (final c in shown)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 1),
            child: PlayingCardView(
              key: ValueKey('shown-${c.id}'),
              card: c,
              width: big ? revealWidth : backWidth,
              manilha: v.rules.isManilha(c, vira: v.vira),
            ),
          ),
        for (var i = 0; i < hidden; i++)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 1),
            child: CardBack(width: backWidth),
          ),
      ],
    );
    if (signal == 'call') {
      cards = _PulledCards(
        key: ValueKey('call-${v.handNumber}-${v.rounds.length}'),
        // Toward the player: up across the table, out to the sides.
        toward: switch (position) {
          1 => const Offset(1, 0),
          3 => const Offset(-1, 0),
          _ => const Offset(0, -1),
        },
        child: cards,
      );
    }
    return Padding(
      padding: const EdgeInsets.all(6),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (position != 0) cards,
          const SizedBox(height: 4),
          // The partner's balloon goes beside the name: below it, the
          // cards played in the middle would cover it.
          if (position == 2 && bubble != null)
            FittedBox(
              fit: BoxFit.scaleDown,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [name, const SizedBox(width: 6), bubble],
              ),
            )
          else ...[
            name,
            ?bubble,
          ],
        ],
      ),
    );
  }
}

/// A card on its way to the table: it grows from the size of the cards in
/// the player's hand ([from], a fraction) to its own.
class _Flying extends StatelessWidget {
  const _Flying({
    required this.flight,
    required this.from,
    required this.child,
  });

  final Animation<double> flight;
  final double from;
  final Widget child;

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
    animation: flight,
    builder: (context, child) => Transform.scale(
      scale: from + (1 - from) * Curves.easeOut.transform(flight.value),
      child: child,
    ),
    child: child,
  );
}

/// "Chamar o jogo": the partner pulls their cards in, twice, subtly.
class _PulledCards extends StatefulWidget {
  const _PulledCards({super.key, required this.child, required this.toward});

  final Widget child;
  final Offset toward;

  @override
  State<_PulledCards> createState() => _PulledCardsState();
}

class _PulledCardsState extends State<_PulledCards>
    with SingleTickerProviderStateMixin {
  late final _c = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 450),
  );

  @override
  void initState() {
    super.initState();
    _pull();
  }

  Future<void> _pull() async {
    for (var i = 0; i < 2 && mounted; i++) {
      await _c.forward(from: 0);
      if (!mounted) return;
      await _c.reverse();
    }
  }

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
    animation: _c,
    builder: (context, child) => Transform.translate(
      offset: widget.toward * (7 * Curves.easeOut.transform(_c.value)),
      child: Transform.scale(scale: 1 - 0.04 * _c.value, child: child),
    ),
    child: widget.child,
  );
}

/// Where things go on the table: the seats' badges (0 bottom, 1 right,
/// 2 top, 3 left), the cards they played, and the deck with the vira.
enum _Spot { seat0, seat1, seat2, seat3, play0, play1, play2, play3, deck }

/// Lays the table out from what the seats take up: the cards played sit
/// between the top and bottom badges, and the deck between those two
/// cards, smaller when it must be, so a card played never covers the vira.
class _TableLayout extends MultiChildLayoutDelegate {
  _TableLayout({
    required this.cardWidth,
    required this.deal,
    this.dealt = const [],
    this.flights = const [],
  }) : super(relayout: Listenable.merge([deal, ...flights]));

  /// Each screen position's card being played, from 0 (in the hand) to 1
  /// (on the table).
  final List<Animation<double>> flights;

  final double cardWidth;

  /// Dealing: how far along, and for each card dealt, the position of the
  /// seat it goes to and when it leaves and how long it flies (fractions
  /// of [deal]).
  final Animation<double> deal;
  final List<(int, double, double)> dealt;

  @override
  void performLayout(Size size) {
    final loose = BoxConstraints.loose(size);
    final seats = <int, Rect>{};
    Size seat(_Spot id, Offset Function(Size s) at) {
      if (!hasChild(id)) return Size.zero;
      final s = layoutChild(id, loose);
      positionChild(id, at(s));
      seats[id.index] = at(s) & s;
      return s;
    }

    final top = seat(_Spot.seat2, (s) => Offset((size.width - s.width) / 2, 0));
    final bottom = seat(
      _Spot.seat0,
      (s) => Offset((size.width - s.width) / 2, size.height - s.height),
    );
    // The sides a bit above the middle, as before.
    seat(
      _Spot.seat1,
      (s) => Offset(size.width - s.width, (size.height - s.height) * 0.29),
    );
    seat(_Spot.seat3, (s) => Offset(0, (size.height - s.height) * 0.29));

    final cw = cardWidth, ch = cardWidth / cardAspect;
    final bandTop = top.height, bandBottom = size.height - bottom.height;
    final band = max(0.0, bandBottom - bandTop);

    // The deck as it would be (the pile, a square as tall as its cards,
    // and the hand's value under it), or smaller, down to about half.
    final deckFull = hasChild(_Spot.deck)
        ? cw * 0.85 / cardAspect + 8 + 30
        : 0.0;
    final room = band - 2 * ch - 8;
    final cx = (size.width - cw) / 2;
    final pad = cw * 0.9;
    double sideX(double align) =>
        pad + (size.width - 2 * pad - cw) * (align + 1) / 2;
    // Too short for the deck between the cards (a wide screen with the
    // professor's comment open): beside them, if it fits there whole.
    final besideW = cx - (sideX(-0.78) + cw) - 12;
    final beside =
        room < deckFull &&
        besideW >= max(cw * 0.85 / cardAspect, 120.0) &&
        band >= deckFull;
    final deck = hasChild(_Spot.deck)
        ? layoutChild(
            _Spot.deck,
            BoxConstraints.loose(
              beside
                  ? Size(besideW, deckFull)
                  : Size(size.width, max(deckFull * 0.55, min(room, deckFull))),
            ),
          )
        : Size.zero;
    final deckH = beside ? 0.0 : deck.height;
    // Space left over goes between the cards and the deck (not too much,
    // so the cards stay together), the rest above and below.
    final spare = max(0.0, band - 2 * ch - deckH);
    final gap = min(spare / (beside ? 3 : 4), ch * 0.3);
    final cluster = 2 * ch + deckH + (beside ? 1 : 2) * gap;
    final y0 = bandTop + max(0.0, (band - cluster) / 2);
    final topPlay = y0;
    final bottomPlay = y0 + cluster - ch;
    final middle = y0 + cluster / 2;

    // Where a card played comes from: the cards over the name, or the
    // viewer's hand below the table.
    Offset handOf(int p) {
      final seat = seats[p];
      return p == 0 || seat == null
          ? Offset(size.width / 2, size.height + 60)
          : Offset(seat.center.dx, seat.top + seat.height * 0.3);
    }

    void place(_Spot id, Offset at) {
      if (!hasChild(id)) return;
      layoutChild(id, BoxConstraints.tight(Size(cw, ch)));
      final p = id.index - _Spot.play0.index;
      final t = p < flights.length ? flights[p].value : 1.0;
      positionChild(
        id,
        t >= 1
            ? at
            : Offset.lerp(
                handOf(p) - Offset(cw / 2, ch / 2),
                at,
                Curves.easeOut.transform(t),
              )!,
      );
    }

    place(_Spot.play2, Offset(cx, topPlay));
    place(_Spot.play0, Offset(cx, bottomPlay));
    place(_Spot.play1, Offset(sideX(0.78), middle - ch / 2));
    place(_Spot.play3, Offset(sideX(-0.78), middle - ch / 2));
    final deckAt = beside
        ? Offset(cx - 6 - deck.width, middle - deck.height / 2)
        : Offset((size.width - deck.width) / 2, y0 + ch + gap);
    if (hasChild(_Spot.deck)) positionChild(_Spot.deck, deckAt);

    // The cards being dealt: from the deck (its upper part, the pile) to
    // the cards over each name, or down to the viewer's hand.
    final from = deckAt + Offset(deck.width / 2, deck.height * 0.38);
    for (var i = 0; i < dealt.length; i++) {
      if (!hasChild('deal$i')) continue;
      final (p, start, flight) = dealt[i];
      final card = layoutChild('deal$i', loose);
      final seat = seats[p];
      final to = p == 0 || seat == null
          ? Offset(size.width / 2, size.height + 60)
          : Offset(seat.center.dx, seat.top + seat.height * 0.3);
      final t = Curves.easeOut.transform(
        ((deal.value - start) / flight).clamp(0.0, 1.0),
      );
      positionChild(
        'deal$i',
        Offset.lerp(from, to, t)! - Offset(card.width / 2, card.height / 2),
      );
    }
  }

  @override
  bool shouldRelayout(_TableLayout old) => old.cardWidth != cardWidth;
}

/// The middle of the table, as in a real game: the vira face up with the
/// rest of the deck across it, and what the hand is worth right below.
class _DeckPile extends StatelessWidget {
  const _DeckPile({
    required this.vira,
    required this.width,
    required this.handValue,
  });

  final deck.Card? vira;
  final double width;
  final int handValue;

  @override
  Widget build(BuildContext context) {
    final height = width / cardAspect;
    final raised = handValue > 1;
    final viraCard = vira == null
        ? null
        : PlayingCardView(
            key: const ValueKey('vira'),
            card: vira!,
            width: width,
          );
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        SizedBox(
          width: height,
          height: height,
          child: Stack(
            alignment: Alignment.center,
            children: [
              ?viraCard,
              // The deck, a few cards thick, lying across the vira.
              for (var i = 2; i >= 0; i--)
                Transform.translate(
                  // Lower than the vira's middle, so its corner shows.
                  offset: Offset(-i * 1.2, height * 0.2 - i * 1.2),
                  child: RotatedBox(
                    quarterTurns: 1,
                    child: CardBack(width: width),
                  ),
                ),
            ],
          ),
        ),
        const SizedBox(height: 8),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
          decoration: BoxDecoration(
            color: raised ? AppColors.gold : Colors.black26,
            borderRadius: BorderRadius.circular(999),
          ),
          child: Text(
            handValue == 1 ? 'Vale 1 tento' : 'Vale $handValue tentos',
            style: TextStyle(
              color: raised ? Colors.black87 : Colors.white,
              fontWeight: FontWeight.w800,
              fontSize: raised ? 15 : 13,
            ),
          ),
        ),
      ],
    );
  }
}

class _RoundDots extends StatelessWidget {
  const _RoundDots({required this.rounds, required this.myTeam});

  final List<RoundView> rounds;
  final Team myTeam;

  @override
  Widget build(BuildContext context) {
    Color colorOf(int i) {
      if (i >= rounds.length) return Colors.white24;
      final w = rounds[i].winner;
      if (w == null) return Colors.white70;
      return w == myTeam ? AppColors.teamA : AppColors.teamB;
    }

    return Row(
      children: [
        for (var i = 0; i < 3; i++)
          Container(
            margin: const EdgeInsets.only(left: 4),
            width: 14,
            height: 14,
            decoration: BoxDecoration(
              color: colorOf(i),
              shape: BoxShape.circle,
              border: Border.all(color: Colors.white54),
            ),
          ),
      ],
    );
  }
}

/// Asks before leaving a game in progress.
Future<bool> confirmLeaveGame(BuildContext context, {String? message}) async {
  final leave = await showAppDialog<bool>(
    context,
    title: 'Sair do jogo?',
    message: message ?? 'A partida em andamento será perdida.',
    actions: const [
      AppDialogAction(label: 'Continuar jogando', value: false),
      AppDialogAction(label: 'Sair', value: true, isDestructive: true),
    ],
  );
  return leave == true;
}

/// "15 s", "12 min", "5 h", "1 d 4 h" (slow games count days).
String timeLeftLabel(int seconds) {
  if (seconds < 100) return '$seconds s';
  if (seconds < 3600) return '${(seconds / 60).ceil()} min';
  final hours = (seconds / 3600).ceil();
  if (hours < 24) return '$hours h';
  final d = hours ~/ 24, h = hours % 24;
  return h == 0 ? '$d d' : '$d d $h h';
}

/// A covered card the viewer may know (their own, or the partner's): shown
/// faded for a moment, then turned face down, so it reads as covered.
class _CoveredPlay extends StatefulWidget {
  const _CoveredPlay({super.key, required this.card, required this.width});
  final deck.Card card;
  final double width;

  @override
  State<_CoveredPlay> createState() => _CoveredPlayState();
}

class _CoveredPlayState extends State<_CoveredPlay> {
  bool _down = false;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _timer = Timer(const Duration(milliseconds: 1400), () {
      if (mounted) setState(() => _down = true);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AnimatedSwitcher(
    duration: const Duration(milliseconds: 350),
    transitionBuilder: (child, anim) => ScaleTransition(
      scale: Tween(begin: 0.85, end: 1.0).animate(anim),
      child: FadeTransition(opacity: anim, child: child),
    ),
    child: _down
        ? CardBack(key: const ValueKey('down'), width: widget.width)
        : Opacity(
            key: const ValueKey('up'),
            opacity: 0.55,
            child: PlayingCardView(card: widget.card, width: widget.width),
          ),
  );
}
