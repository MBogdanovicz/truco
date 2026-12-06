import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/data/hand_history.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/game_session.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/truco_game.dart';
import 'package:truco/features/history/replay_screen.dart';

void main() {
  test('a saved game replays hand by hand, hiding the opponents', () {
    final s = GameSession(
      rules: TrucoRules.paulista,
      seed: 7,
      firstDealer: 3,
      random: Random(7),
      bots: const [
        AiLevel.medium,
        AiLevel.medium,
        AiLevel.medium,
        AiLevel.medium,
      ],
    );
    // Seat 0 is a bot here too, so the whole game plays out by itself.
    s.advance();
    final saved = SavedGame(
      id: '1',
      at: DateTime(2026),
      names: const ['Eu', 'Zeca', 'Bia', 'Tonho'],
      rules: s.rules,
      seed: s.seed,
      firstDealer: s.firstDealer,
      bots: s.bots,
      log: [...s.log],
    );
    expect(saved.hands, greaterThan(1));
    final again = SavedGame.fromJson(saved.toJson());
    expect(again.session().game.scores, s.game.scores);
    final views = replayViews(again, 1);
    expect(views.length, greaterThan(3));
    // Partner's cards open, opponents' never in hand.
    final first = views.first;
    expect(first.partnerHand, hasLength(3));
    expect(first.hand, hasLength(3));
    for (final v in views) {
      expect(v.myTurn || v.mustAnswer || v.canShow, isFalse);
      for (final p in v.currentPlays) {
        if (p.covered && p.seat.isOdd) expect(p.card, isNull);
      }
    }
    expect(views.last.phase, isNot(GamePhase.playing));
  });

  test('a mão de ferro replays with my cards and my partner\'s open', () {
    for (var seed = 1; seed < 300; seed++) {
      final s = GameSession(
        rules: TrucoRules.paulista,
        seed: seed,
        firstDealer: 3,
        random: Random(seed),
        bots: const [
          AiLevel.medium,
          AiLevel.medium,
          AiLevel.medium,
          AiLevel.medium,
        ],
      );
      s.advance();
      final saved = SavedGame(
        id: '$seed',
        at: DateTime(2026),
        names: const ['Eu', 'Zeca', 'Bia', 'Tonho'],
        rules: s.rules,
        seed: s.seed,
        firstDealer: s.firstDealer,
        bots: s.bots,
        log: [...s.log],
      );
      for (var h = 1; h <= saved.hands; h++) {
        if (!saved.session(saved.handStarts[h - 1]).game.iron) continue;
        final first = replayViews(saved, h).first;
        expect(first.iron, isFalse);
        expect(first.hand, hasLength(3));
        expect(first.partnerHand, hasLength(3));
        return;
      }
    }
    fail('no mão de ferro found');
  });
}
