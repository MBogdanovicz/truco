import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../data/hand_history.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import 'replay_screen.dart';

String _date(DateTime d) =>
    '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')} '
    '${d.hour.toString().padLeft(2, '0')}:${d.minute.toString().padLeft(2, '0')}';

/// "Mãos salvas": the hands marked for review and the last games against
/// the computer, each opening the replayer.
class SavedHandsScreen extends ConsumerWidget {
  const SavedHandsScreen({super.key});

  void _open(BuildContext context, SavedGame g, int hand) =>
      Navigator.of(context).push(
        MaterialPageRoute<void>(
          builder: (_) => ReplayScreen(gameId: g.id, hand: hand),
        ),
      );

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final all = ref.watch(handHistoryProvider);
    final games = [
      for (final g in all)
        if (!g.botOnly) g,
    ];
    final marked = [
      for (final g in all)
        for (final m in g.marks) (g, m),
    ];
    return AppScaffold(
      title: 'Mãos salvas',
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(4, 0, 4, 16),
          child: Text(
            'As suas últimas ${HandHistoryNotifier.keep} partidas (contra o '
            'computador, online e de torneio) ficam aqui, e as mãos que você '
            'marcar (🔖 na mesa) não somem. As partidas online aparecem até a '
            'última mão encerrada. Só aparecem as suas cartas e as do '
            'parceiro; as dos adversários, quando jogadas ou mostradas.',
            style: Theme.of(context).textTheme.bodyMedium,
          ),
        ),
        AppSection(
          header: 'Mãos marcadas',
          children: [
            if (marked.isEmpty)
              const AppTile(
                title: 'Nenhuma mão marcada',
                subtitle: 'Na mesa, toque no 🔖 para marcar a mão.',
              ),
            for (final (g, m) in marked)
              AppTile(
                title: 'Mão ${m.hand} · ${_date(g.at)}',
                subtitle: m.note.isEmpty ? null : m.note,
                leading: const Icon(Icons.bookmark),
                trailing: IconButton(
                  tooltip: 'Desmarcar',
                  icon: const Icon(Icons.close),
                  onPressed: () => ref
                      .read(handHistoryProvider.notifier)
                      .unmark(g.id, m.hand),
                ),
                onTap: () => _open(context, g, m.hand),
              ),
          ],
        ),
        AppSection(
          header: 'Partidas recentes',
          children: [
            if (games.isEmpty) const AppTile(title: 'Nenhuma partida ainda'),
            for (final g in games)
              AppTile(
                title: '${_date(g.at)} · ${g.score.$1} × ${g.score.$2}',
                subtitle:
                    '${g.hands} ${g.hands == 1 ? 'mão' : 'mãos'} · com '
                    '${g.names[(g.me + 2) % 4]} contra '
                    '${g.names[(g.me + 1) % 4]} e ${g.names[(g.me + 3) % 4]}',
                leading: const Icon(Icons.history),
                onTap: () => _open(context, g, 1),
              ),
          ],
        ),
      ],
    );
  }
}
