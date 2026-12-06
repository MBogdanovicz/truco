import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../data/hand_history.dart';
import '../../data/shared_hands.dart';
import '../../domain/game/table_view.dart';
import '../../domain/scorekeeper/team.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import '../game/game_table.dart';

/// The table, move by move, of one hand of a saved game, as the person saw it
/// plus the partner's cards. The opponents' cards show only when played
/// (or shown at the end of the hand). In a mão de ferro, where nobody saw
/// their cards, the replay shows the person's and the partner's.
List<TableView> replayViews(SavedGame game, int hand) {
  final starts = game.handStarts;
  final from = starts[hand - 1];
  // The "next" entry that deals the following hand is left out.
  final to = hand < starts.length ? starts[hand] - 1 : game.log.length;
  final views = <TableView>[];
  for (var k = from; k <= to; k++) {
    final s = game.session(k);
    final v = s.viewFor(game.me);
    final view = v.copyWith(
      hand: s.game.handOf(game.me),
      iron: false,
      partnerHand: s.game.handOf((game.me + 2) % 4),
      mustAnswer: false,
      myTurn: false,
      canShow: false,
      canRaise: false,
      canCover: false,
      showLastRound: v.currentPlays.isEmpty && v.rounds.isNotEmpty,
    );
    // Moves that change nothing on the table (passing on showing the
    // cards, say) are skipped.
    if (views.isNotEmpty && _same(views.last, view)) continue;
    views.add(view);
  }
  return views;
}

bool _same(TableView a, TableView b) =>
    a.phase == b.phase &&
    a.turn == b.turn &&
    a.stakeLevel == b.stakeLevel &&
    a.currentPlays.length == b.currentPlays.length &&
    a.rounds.length == b.rounds.length &&
    a.shown.length == b.shown.length &&
    a.pending?.toLevel == b.pending?.toLevel;

class ReplayScreen extends ConsumerStatefulWidget {
  const ReplayScreen({super.key, this.gameId = '', this.hand = 1, this.shared});

  final String gameId;
  final int hand;

  /// A hand someone shared by link (not in this device's history).
  final SavedGame? shared;

  @override
  ConsumerState<ReplayScreen> createState() => _ReplayScreenState();
}

class _ReplayScreenState extends ConsumerState<ReplayScreen> {
  late int _hand = widget.hand;
  List<TableView> _views = const [];
  int _step = 0;
  Timer? _timer;

  SavedGame? get _game =>
      widget.shared ??
      ref
          .read(handHistoryProvider)
          .where((g) => g.id == widget.gameId)
          .firstOrNull;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _load() {
    final g = _game;
    if (g == null) return;
    _hand = _hand.clamp(1, g.hands);
    _views = replayViews(g, _hand);
    _step = 0;
  }

  void _go(int step) {
    setState(() => _step = step.clamp(0, _views.length - 1));
  }

  void _toHand(int hand) {
    _stop();
    setState(() {
      _hand = hand;
      _load();
    });
  }

  void _togglePlay() {
    if (_timer != null) return _stop();
    if (_step >= _views.length - 1) _go(0);
    setState(() {
      _timer = Timer.periodic(const Duration(milliseconds: 1100), (_) {
        if (_step >= _views.length - 1) return _stop();
        _go(_step + 1);
      });
    });
  }

  void _stop() {
    _timer?.cancel();
    setState(() => _timer = null);
  }

  /// Marks this hand (asking for an optional note), or unmarks it.
  Future<void> _toggleMark(SavedGame g, HandMark? mark) async {
    final history = ref.read(handHistoryProvider.notifier);
    if (mark != null) {
      history.unmark(g.id, _hand);
      return;
    }
    final note = await _askNote('');
    if (note == null) return;
    history.mark(g.id, HandMark(hand: _hand, note: note));
  }

  Future<void> _editNote(SavedGame g, HandMark mark) async {
    final note = await _askNote(mark.note);
    if (note == null) return;
    ref
        .read(handHistoryProvider.notifier)
        .mark(g.id, HandMark(hand: _hand, note: note));
  }

  /// The note for a marked hand; null if cancelled.
  Future<String?> _askNote(String current) async {
    final note = TextEditingController(text: current);
    final ok = await showAppDialog<bool>(
      context,
      title: 'Marcar a mão $_hand',
      content: Padding(
        padding: const EdgeInsets.only(top: 12),
        child: AppTextField(
          controller: note,
          label: 'Nota (opcional)',
          maxLength: 120,
        ),
      ),
      actions: const [
        AppDialogAction(label: 'Cancelar', value: false),
        AppDialogAction(label: 'Salvar', value: true, isPrimary: true),
      ],
    );
    // Not disposed here: the dialog still uses it while it closes.
    final text = note.text.trim();
    return ok == true ? text : null;
  }

  Future<void> _share(SavedGame g) async {
    try {
      final link = await ref.read(sharedHandsProvider).share(g, _hand);
      await Clipboard.setData(ClipboardData(text: link));
      if (mounted) {
        showAppToast(context, 'Link da mão copiado. É só colar e mandar.');
      }
    } on Object catch (e) {
      debugPrint('Share hand: $e');
      if (mounted) {
        showAppToast(
          context,
          'Não foi possível compartilhar agora. Entre com seu e-mail e '
          'tente de novo.',
        );
      }
    }
  }

  Future<void> _copy(SavedGame g) async {
    await Clipboard.setData(ClipboardData(text: g.export(hand: _hand)));
    if (mounted) {
      showAppToast(context, 'Mão copiada.');
    }
  }

  @override
  Widget build(BuildContext context) {
    ref.watch(handHistoryProvider);
    final g = _game;
    if (g == null || _views.isEmpty) {
      return const AppScaffold(
        title: 'Mão salva',
        body: Center(child: Text('Esta partida não está mais salva.')),
      );
    }
    final mark = g.marks.where((m) => m.hand == _hand).firstOrNull;
    final view = _views[_step];
    return Scaffold(
      backgroundColor: Colors.black,
      body: Column(
        children: [
          Expanded(
            child: GameTable(
              key: ValueKey('replay-$_hand'),
              model: GameTableModel(
                view: view,
                names: g.names,
                wins: const {Team.a: 0, Team.b: 0},
                personas: true,
              ),
              actions: GameTableActions(
                playCard: (_, {covered = false}) {},
                playBlind: (_) {},
                raise: () {},
                accept: () {},
                fold: () {},
                onLeave: () => Navigator.of(context).maybePop(),
              ),
            ),
          ),
          SafeArea(
            top: false,
            child: Container(
              color: const Color(0xFF111111),
              padding: const EdgeInsets.fromLTRB(8, 6, 8, 6),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (mark != null)
                    InkWell(
                      onTap: widget.shared == null
                          ? () => _editNote(g, mark)
                          : null,
                      child: Padding(
                        padding: const EdgeInsets.only(bottom: 4),
                        child: Text(
                          mark.note.isEmpty
                              ? '🔖 Mão marcada · toque para anotar'
                              : '🔖 ${mark.note}',
                          style: const TextStyle(color: Colors.white70),
                        ),
                      ),
                    ),
                  FittedBox(
                    fit: BoxFit.scaleDown,
                    child: Row(
                      children: [
                        IconButton(
                          tooltip: 'Mão anterior',
                          color: Colors.white,
                          onPressed: _hand > 1
                              ? () => _toHand(_hand - 1)
                              : null,
                          icon: const Icon(Icons.skip_previous),
                        ),
                        IconButton(
                          tooltip: 'Voltar uma jogada',
                          color: Colors.white,
                          onPressed: _step > 0 ? () => _go(_step - 1) : null,
                          icon: const Icon(Icons.chevron_left),
                        ),
                        IconButton(
                          tooltip: _timer == null ? 'Reproduzir' : 'Pausar',
                          color: Colors.white,
                          onPressed: _togglePlay,
                          icon: Icon(
                            _timer == null ? Icons.play_arrow : Icons.pause,
                          ),
                        ),
                        IconButton(
                          tooltip: 'Avançar uma jogada',
                          color: Colors.white,
                          onPressed: _step < _views.length - 1
                              ? () => _go(_step + 1)
                              : null,
                          icon: const Icon(Icons.chevron_right),
                        ),
                        IconButton(
                          tooltip: 'Próxima mão',
                          color: Colors.white,
                          onPressed: _hand < g.hands
                              ? () => _toHand(_hand + 1)
                              : null,
                          icon: const Icon(Icons.skip_next),
                        ),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 6),
                          child: Text(
                            'Mão $_hand de ${g.hands}\n'
                            '${_step + 1}/${_views.length}',
                            textAlign: TextAlign.center,
                            style: const TextStyle(
                              color: Colors.white70,
                              fontSize: 12,
                            ),
                          ),
                        ),
                        if (widget.shared == null)
                          IconButton(
                            key: const ValueKey('replay-mark'),
                            tooltip: mark == null
                                ? 'Marcar a mão'
                                : 'Desmarcar a mão',
                            color: mark == null ? Colors.white : Colors.amber,
                            onPressed: () => _toggleMark(g, mark),
                            icon: Icon(
                              mark == null
                                  ? Icons.bookmark_add_outlined
                                  : Icons.bookmark,
                            ),
                          ),
                        if (widget.shared == null)
                          IconButton(
                            tooltip: 'Compartilhar o link da mão',
                            color: Colors.white,
                            onPressed: () => _share(g),
                            icon: const Icon(Icons.share),
                          ),
                        IconButton(
                          tooltip: 'Copiar a mão',
                          color: Colors.white,
                          onPressed: () => _copy(g),
                          icon: const Icon(Icons.copy),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
