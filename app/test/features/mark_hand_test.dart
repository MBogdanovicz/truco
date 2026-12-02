import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/personas.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/features/game/game_table_screen.dart';
import 'package:truco/features/game/local_game_controller.dart';

void main() {
  test('the 🔖 marks the current hand and lights up, even at once', () async {
    SharedPreferences.setMockInitialValues({});
    final c = ProviderContainer();
    addTearDown(c.dispose);
    final ctrl = c.read(localGameControllerProvider.notifier);
    for (final dealer in [0, 1, 2, 3]) {
      ctrl.start(
        LocalGameSetup(
          rules: TrucoRules.paulista,
          partnerLevel: AiLevel.easy,
          opponentLevel: AiLevel.easy,
          myName: 'Eu',
        ),
      );
      expect(ctrl.currentHandMarked, isFalse, reason: 'dealer $dealer');
      ctrl.toggleMark();
      expect(ctrl.currentHandMarked, isTrue, reason: 'dealer $dealer');
      ctrl.toggleMark();
      expect(ctrl.currentHandMarked, isFalse);
      ctrl.quit();
    }
    await Future<void>.delayed(const Duration(seconds: 2));
  });

  testWidgets('the 🔖 at the table asks for a note and lights up', (
    tester,
  ) async {
    SharedPreferences.setMockInitialValues({});
    tester.view.physicalSize = const Size(1080, 2340);
    tester.view.devicePixelRatio = 3;
    addTearDown(tester.view.reset);
    final c = ProviderContainer();
    addTearDown(c.dispose);
    c
        .read(localGameControllerProvider.notifier)
        .start(
          LocalGameSetup(
            rules: TrucoRules.paulista,
            partnerLevel: AiLevel.easy,
            opponentLevel: AiLevel.easy,
            myName: 'Eu',
          ),
        );
    await tester.pumpWidget(
      UncontrolledProviderScope(
        container: c,
        child: const MaterialApp(home: GameTableScreen()),
      ),
    );
    await tester.pump(const Duration(seconds: 1));
    expect(find.byIcon(Icons.bookmark), findsNothing);
    await tester.tap(find.byKey(const ValueKey('mark-hand')));
    await tester.pumpAndSettle(const Duration(milliseconds: 100));
    await tester.enterText(find.byType(TextField).last, 'teste');
    await tester.tap(find.text('Marcar'));
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.byIcon(Icons.bookmark), findsOneWidget);
    c.read(localGameControllerProvider.notifier).quit();
    await tester.pump(const Duration(seconds: 5));
  });

  test('a tournament match seats the chosen players', () async {
    SharedPreferences.setMockInitialValues({});
    final c = ProviderContainer();
    addTearDown(c.dispose);
    final ctrl = c.read(localGameControllerProvider.notifier);
    ctrl.start(
      LocalGameSetup(
        rules: TrucoRules.paulista,
        partnerLevel: AiLevel.hard,
        opponentLevel: AiLevel.easy,
        myName: 'Eu',
        people: (
          partner: personaNamed('Valdo')!,
          right: personaNamed('Zeca')!,
          left: personaNamed('Tião')!,
        ),
        aiTournamentMatch: 0,
      ),
    );
    expect(c.read(localGameControllerProvider)!.names, [
      'Eu',
      'Zeca',
      'Valdo',
      'Tião',
    ]);
    ctrl.quit();
    await Future<void>.delayed(const Duration(seconds: 2));
  });
}
