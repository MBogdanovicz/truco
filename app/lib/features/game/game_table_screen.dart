import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../data/ads.dart';
import '../../data/hand_history.dart';
import '../../domain/game/truco_game.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import 'dealer_draw.dart';
import 'game_table.dart';
import 'local_game_controller.dart';

/// The card table for a game against the computer.
class GameTableScreen extends ConsumerWidget {
  const GameTableScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final model = ref.watch(localGameControllerProvider);
    // The 🔖 lights up when the current hand is marked.
    ref.watch(handHistoryProvider);
    final ctrl = ref.read(localGameControllerProvider.notifier);
    final draw = ref.watch(dealerDrawProvider);
    if (draw != null) {
      return PopScope(
        canPop: false,
        onPopInvokedWithResult: (didPop, _) {
          if (didPop) return;
          ctrl.quit();
          context.go('/');
        },
        child: DealerDrawView(
          draw: draw,
          mySeat: humanSeat,
          onPick: ctrl.pickDealerCard,
          onLeave: () {
            ctrl.quit();
            context.go('/');
          },
        ),
      );
    }
    if (model == null) {
      return AppScaffold(
        title: 'Jogar truco',
        body: Center(
          child: AppButton(
            label: 'Novo jogo',
            onPressed: () => context.go('/jogo'),
          ),
        ),
      );
    }
    final tournament = ctrl.inAiTournament;
    void leave() {
      ctrl.quit();
      context.go(tournament ? '/jogo/torneio-ia' : '/');
    }

    Future<void> confirmLeave() async {
      if (model.view.phase == GamePhase.gameOver) return leave();
      if (await confirmLeaveGame(context) && context.mounted) leave();
    }

    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) confirmLeave();
      },
      child: GameTable(
        model: model,
        actions: GameTableActions(
          playCard: ctrl.playCard,
          playBlind: ctrl.playBlind,
          raise: ctrl.raise,
          accept: ctrl.accept,
          fold: ctrl.fold,
          onLeave: confirmLeave,
          onDismissTip: ctrl.dismissTip,
          showCards: ctrl.showCards,
          skipShow: ctrl.skipShow,
          onRematch: tournament
              ? null
              : () async {
                  await Ads.beforeGame(ref);
                  ctrl.rematch();
                },
          gameOverExtra: tournament
              ? 'O resultado já está no torneio. Toque em Sair para voltar '
                    'à chave.'
              : null,
          onMark: () => _toggleMark(context, ctrl),
          marked: ctrl.currentHandMarked,
        ),
      ),
    );
  }
}

/// The 🔖 at the table: marks the hand (with an optional note) or, if it
/// was marked, unmarks it.
Future<void> _toggleMark(BuildContext context, LocalGameController ctrl) async {
  final hand = ctrl.currentHand;
  if (hand == null) return;
  if (ctrl.currentHandMarked) {
    ctrl.toggleMark();
    showAppToast(context, 'Mão $hand desmarcada.');
    return;
  }
  final note = TextEditingController();
  final ok = await showAppDialog<bool>(
    context,
    title: 'Marcar a mão $hand',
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
      AppDialogAction(label: 'Marcar', value: true, isPrimary: true),
    ],
  );
  // Not disposed here: the dialog still uses it while it closes.
  final text = note.text;
  if (ok != true) return;
  ctrl.markHand(text);
  if (context.mounted) {
    showAppToast(context, 'Mão $hand marcada. Veja em Mãos salvas.');
  }
}
