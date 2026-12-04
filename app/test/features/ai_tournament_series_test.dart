import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:truco/data/ai_tournament_repository.dart';
import 'package:truco/domain/game/ai_tournament.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/truco_game.dart';
import 'package:truco/features/game/local_game_controller.dart';

void main() {
  testWidgets('a series game counts even if the person leaves during the '
      'last animation', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final c = ProviderContainer();
    addTearDown(c.dispose);
    c.read(aiTournamentProvider);
    c
        .read(aiTournamentProvider.notifier)
        .start(
          AiTournamentFormat.knockout,
          'Bia',
          teams: 4,
          bestOf: 3,
          finalBestOf: 3,
        );
    final ctrl = c.read(localGameControllerProvider.notifier)..speed = 0.01;
    final t = c.read(aiTournamentProvider)!;
    final i = t.myNextMatch!;
    final people = aiMatchPeople(t, i);
    ctrl.start(
      LocalGameSetup(
        rules: TrucoRules.paulista,
        partnerLevel: people.partner.level,
        opponentLevel: people.right.level,
        myName: 'Eu',
        people: people,
        aiTournamentMatch: i,
      ),
    );
    var guard = 0;
    while (guard++ < 5000 && ctrl.session!.game.phase != GamePhase.gameOver) {
      await tester.pump(const Duration(milliseconds: 50));
      final m = c.read(localGameControllerProvider);
      if (m == null || m.busy) continue;
      if (m.view.canShow) {
        ctrl.skipShow();
      } else if (m.view.mustAnswer) {
        ctrl.accept();
      } else if (m.view.myTurn) {
        ctrl.playCard(ctrl.session!.game.handOf(0).first);
      }
    }
    // The game is decided; the person leaves before the last frame shows.
    ctrl.quit();
    expect(c.read(aiTournamentProvider)!.matches[i].games, hasLength(1));
    await tester.pump(const Duration(seconds: 5));
  });

  for (final bestOf in [1, 3]) {
    testWidgets('the end panel: no series line in a single game, the series '
        'with this game in it otherwise (best of $bestOf)', (tester) async {
      SharedPreferences.setMockInitialValues({});
      final c = ProviderContainer();
      addTearDown(c.dispose);
      c.read(aiTournamentProvider);
      c
          .read(aiTournamentProvider.notifier)
          .start(
            AiTournamentFormat.cup,
            'Bia',
            teams: 4,
            bestOf: bestOf,
            finalBestOf: bestOf,
          );
      final ctrl = c.read(localGameControllerProvider.notifier)..speed = 0.01;
      final t = c.read(aiTournamentProvider)!;
      final i = t.myNextMatch!;
      final people = aiMatchPeople(t, i);
      ctrl.start(
        LocalGameSetup(
          rules: TrucoRules.paulista,
          partnerLevel: people.partner.level,
          opponentLevel: people.right.level,
          myName: 'Eu',
          people: people,
          aiTournamentMatch: i,
        ),
      );
      var guard = 0;
      while (guard++ < 8000 &&
          c.read(localGameControllerProvider)?.view.phase !=
              GamePhase.gameOver) {
        await tester.pump(const Duration(milliseconds: 50));
        final m = c.read(localGameControllerProvider);
        if (m == null || m.busy) continue;
        if (m.view.canShow) {
          ctrl.skipShow();
        } else if (m.view.mustAnswer) {
          ctrl.accept();
        } else if (m.view.myTurn) {
          ctrl.playCard(ctrl.session!.game.handOf(0).first);
        }
      }
      final m = c.read(localGameControllerProvider)!;
      expect(m.view.phase, GamePhase.gameOver);
      if (bestOf == 1) {
        expect(m.winsLabel, isNull);
      } else {
        expect(m.winsLabel, 'Série');
        expect(m.wins.values.fold(0, (a, b) => a + b), 1);
      }
      ctrl.quit();
      await tester.pump(const Duration(seconds: 5));
    });
  }
}
