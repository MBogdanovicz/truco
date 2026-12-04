import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../data/ads.dart';
import '../../data/ai_tournament_repository.dart';
import '../../domain/game/ai_tournament.dart';
import '../../data/hand_history.dart';
import '../../domain/game/truco_game.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import 'dealer_draw.dart';
import 'game_table.dart';
import 'local_game_controller.dart';
import 'mark_hand.dart';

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
    // A best-of series still open: the next game starts from here.
    final matchIndex = ctrl.aiTournamentMatch;
    final ai = ref.watch(aiTournamentProvider);
    final series = matchIndex == null || ai == null
        ? null
        : ai.matches[matchIndex];
    final seriesGoesOn = series != null && series.bestOf > 1 && !series.played;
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
          suggest: ctrl.suggest,
          signal: ctrl.signal,
          onRematch: tournament && !seriesGoesOn
              ? null
              : () async {
                  await Ads.beforeGame(ref);
                  ctrl.rematch();
                },
          rematchLabel: seriesGoesOn ? 'Próxima partida' : 'Revanche',
          gameOverExtra: !tournament
              ? null
              : seriesGoesOn
              ? 'Série: vocês ${series.a == 0 ? series.winsA : series.winsB} × '
                    '${series.a == 0 ? series.winsB : series.winsA} eles. '
                    '${aiBestOfLabel(series.bestOf)}.'
              : 'O resultado já está no torneio. Toque em Sair para voltar '
                    'à chave.',
          onMark: () => _toggleMark(context, ctrl),
          marked: ctrl.currentHandMarked,
        ),
      ),
    );
  }
}

Future<void> _toggleMark(BuildContext context, LocalGameController ctrl) async {
  final hand = ctrl.currentHand;
  if (hand == null) return;
  await toggleMarkWithNote(
    context,
    hand: hand,
    marked: ctrl.currentHandMarked,
    unmark: ctrl.toggleMark,
    mark: ctrl.markHand,
  );
}
