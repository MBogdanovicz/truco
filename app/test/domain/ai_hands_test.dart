import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/data/hand_history.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/personas.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/truco_game.dart';

/// Hands Marcelo marked in "Mãos salvas" where the computer played badly.
SavedGame _hand(String name) => SavedGame.fromJson(
  (jsonDecode(File('test/fixtures/$name.json').readAsStringSync()) as Map)
      .cast(),
);

void main() {
  test('mão de onze, first round won, partner keeps the espadilha: play '
      'the 3, not the 2', () {
    final g = _hand('marta_plays_the_3');
    final k = g.log.lastIndexWhere((e) => e['s'] == 2 && e['c'] == '2p');
    final game = g.session(k).game;
    for (var seed = 0; seed < 10; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Marta')!.style,
      ).decide(game.viewFor(2));
      expect(a, isA<PlayCard>());
      expect((a as PlayCard).card.id, '3p', reason: 'seed $seed');
    }
  });

  test('first round ours, an opponent still to play: close the second with '
      'the 2, not the queen (Dona Cida)', () {
    final g = _hand('cida_closes_with_the_2');
    final game = g.session(6).game; // before Dona Cida plays in round 2
    for (var seed = 0; seed < 10; seed++) {
      final a = TrucoBot(
        AiLevel.medium,
        random: Random(seed),
        style: personaNamed('Dona Cida')!.style,
      ).decide(game.viewFor(2));
      if (a is Raise) continue; // trucar fechando is fine too
      expect((a as PlayCard).card.id, '2c', reason: 'seed $seed');
    }
  });

  test('a hopeless hand runs from the truco, always (Seu Lúcio)', () {
    final g = _hand('lucio_runs_hopeless');
    final start = g.handStarts[4];
    final k = g.log.indexWhere((e) => e['t'] == 'accept' && e['s'] == 2, start);
    final v = g.session(k).game.viewFor(2);
    for (var seed = 0; seed < 200; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Seu Lúcio')!.style,
      ).decide(v);
      expect(a, isA<Fold>(), reason: 'seed $seed');
    }
  });

  test("first round made with the gato, an easy player's truco says little: "
      'Seu Lúcio mostly accepts', () {
    final g = _hand('lucio_calls_a_loose_truco');
    final start = g.handStarts[2];
    final k = g.log.indexWhere((e) => e['t'] == 'fold' && e['s'] == 2, start);
    final v = g.session(k).game.viewFor(2);
    var accepted = 0;
    for (var seed = 0; seed < 40; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Seu Lúcio')!.style,
        // Zeca (seat 1) is an easy computer: he calls at random.
        raiseWeights: const [1.8, 1.0, 1.8, 1.8],
      ).decide(v);
      if (a is Accept) accepted++;
    }
    expect(accepted, greaterThan(24));
  });

  test(
    'a round already lost takes the lowest card, keeping the ace (Índio)',
    () {
      final g = _hand('indio_keeps_the_ace');
      final start = g.handStarts[4];
      final k = g.log.indexWhere(
        (e) => e['t'] == 'play' && e['s'] == 2 && e['c'] == 'Ae',
        start,
      );
      final v = g.session(k).game.viewFor(2);
      for (var seed = 0; seed < 10; seed++) {
        final a = TrucoBot(
          AiLevel.medium,
          random: Random(seed),
          style: personaNamed('Índio')!.style,
        ).decide(v);
        if (a is Raise) continue;
        expect((a as PlayCard).card.id, 'Kc', reason: 'seed $seed');
      }
    },
  );

  test('even an easy player runs from a truco on a hand already lost '
      '(Tonho: a queen left against the 3 on the table)', () {
    final g = _hand('tonho_runs_a_lost_hand');
    final start = g.handStarts[9];
    final k = g.log.indexWhere((e) => e['t'] == 'accept' && e['s'] == 2, start);
    final v = g.session(k).game.viewFor(2);
    for (var seed = 0; seed < 50; seed++) {
      final a = TrucoBot(
        AiLevel.easy,
        random: Random(seed),
        style: personaNamed('Tonho')!.style,
      ).decide(v);
      expect(a, isA<Fold>(), reason: 'seed $seed');
    }
  });

  test('Seu Lúcio never covers a card that ties or when no raise is left', () {
    // (fixture, log entry, the card that must go face up)
    for (final (name, k, card) in [
      // First round ours: the 2 ties the 2 shown, and the tie wins the hand.
      ('lucio_covers_the_second', 8, '2p'),
      // First round ours: the king ties the king shown, same thing.
      ('lucio_covers_needlessly', 21, null),
      // Mão de onze: no truco to bait, the 3 face up may close the hand.
      ('lucio_covers_needlessly', 141, null),
    ]) {
      final v = _hand(name).session(k).game.viewFor(2);
      for (var seed = 0; seed < 40; seed++) {
        final a = TrucoBot(
          AiLevel.hard,
          random: Random(seed),
          style: personaNamed('Seu Lúcio')!.style,
        ).decide(v);
        if (a is Raise) continue;
        expect(a, isA<PlayCard>(), reason: '$name $k seed $seed');
        a as PlayCard;
        expect(a.covered, isFalse, reason: '$name $k seed $seed');
        if (card != null) {
          expect(a.card.id, card, reason: '$name $k seed $seed');
        }
      }
    }
  });

  test('a seis over our truco is real strength: Seu Lúcio, with a 3 and '
      'the partner\'s copas, accepts it but never asks nove; the medium '
      'level neither', () {
    final g = _hand('lucio_raises_to_nine');
    final start = g.handStarts.last;
    // Juca Facão (seat 3) raised seis over Seu Lúcio's truco.
    final k = g.log.indexWhere(
      (e) => e['t'] == 'raise' && e['s'] == 2,
      start + 2,
    );
    final v = g.session(k).game.viewFor(2);
    expect(v.pending!.toLevel, 2);
    // Seat 1 is Tonho (easy), seat 3 Juca Facão, who passes lots of facão.
    const weights = [1.8, 1.0, 1.8, 1.35];
    for (final level in [AiLevel.hard, AiLevel.medium]) {
      var raised = 0, folded = 0;
      for (var seed = 0; seed < 100; seed++) {
        final a = TrucoBot(
          level,
          random: Random(seed),
          style: personaNamed('Seu Lúcio')!.style,
          raiseWeights: weights,
        ).decide(v);
        if (a is Raise) raised++;
        if (a is Fold) folded++;
      }
      expect(
        raised,
        lessThanOrEqualTo(level == AiLevel.hard ? 0 : 5),
        reason: '$level',
      );
      expect(folded, lessThan(20), reason: '$level');
    }
  });

  test('pé with no manilha and the first round already ours: no truco yet, '
      'let the partner lead and call it closing (Damian)', () {
    final g = _hand('damian_trucos_too_early');
    final start = g.handStarts.last;
    final k = g.log.indexWhere((e) => e['t'] == 'raise' && e['s'] == 2, start);
    final v = g.session(k).game.viewFor(2);
    expect(v.rounds, isEmpty);
    for (var seed = 0; seed < 100; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Damian')!.style,
      ).decide(v);
      expect(a, isA<PlayCard>(), reason: 'seed $seed');
    }
  });

  test('nove already wins the game: Seu Lúcio accepts it, never doze (it '
      'would only let them win the game)', () {
    final g = _hand('lucio_raises_to_twelve_needlessly');
    final start = g.handStarts[3];
    final k = g.log.indexWhere(
      (e) => e['t'] == 'raise' && e['s'] == 2,
      g.log.indexWhere((e) => e['t'] == 'raise' && e['s'] == 2, start) + 1,
    );
    final v = g.session(k).game.viewFor(2);
    expect(v.pending!.toLevel, 3);
    for (var seed = 0; seed < 100; seed++) {
      final bot = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Seu Lúcio')!.style,
      );
      expect(bot.decide(v), isNot(isA<Raise>()), reason: 'seed $seed');
      expect(bot.suggestAnswer(v), isNot(isA<Raise>()), reason: 'seed $seed');
    }
  });

  test('first round tied, leading the second: the strongest card, the '
      'king, never the 4 (Damian)', () {
    final g = _hand('damian_plays_the_king_after_a_tie');
    final start = g.handStarts[6];
    final k = g.log.indexWhere((e) => e['s'] == 3 && e['c'] == '4p', start);
    final v = g.session(k).game.viewFor(3);
    expect(v.rounds.single.tied, isTrue);
    for (var seed = 0; seed < 50; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Damian')!.style,
      ).decide(v);
      if (a is Raise) continue;
      expect((a as PlayCard).card.id, 'Ke', reason: 'seed $seed');
      expect(a.covered, isFalse);
    }
  });

  test('first round tied, leading the second, the partner seen holding a '
      'better card (mão de onze): the lowest, keeping the best for the '
      'third', () {
    var found = 0;
    for (var seed = 0; seed < 400 && found < 5; seed++) {
      final g = TrucoGame(rules: TrucoRules.paulista, seed: seed);
      final r = Random(seed);
      final bots = [
        for (var s = 0; s < 4; s++) TrucoBot(AiLevel.easy, random: r),
      ];
      var guard = 0;
      while (g.phase != GamePhase.gameOver && guard++ < 3000) {
        if (g.phase == GamePhase.handOver) {
          g.startNextHand();
          continue;
        }
        final seat = [
          0,
          1,
          2,
          3,
        ].firstWhere((s) => g.legalActions(s).isNotEmpty);
        final v = g.viewFor(seat);
        final seen = v.partnerHand;
        if (v.phase == GamePhase.playing &&
            v.currentPlays.isEmpty &&
            v.rounds.length == 1 &&
            v.rounds.single.tied &&
            seen != null &&
            v.hand.length == 2 &&
            seen.map(v.strength).reduce(max) >
                v.hand.map(v.strength).reduce(max)) {
          found++;
          final low = v.hand.reduce(
            (a, b) => v.strength(a) <= v.strength(b) ? a : b,
          );
          for (var k = 0; k < 10; k++) {
            final a = TrucoBot(AiLevel.hard, random: Random(k)).decide(v);
            if (a is! PlayCard) continue;
            expect(v.strength(a.card), v.strength(low), reason: 'seed $seed');
          }
        }
        g.apply(bots[seat].decide(v));
      }
    }
    expect(found, greaterThan(0));
  });

  test("first round, nothing in hand but the partner's gato seen: no truco "
      'yet (Damian)', () {
    final g = _hand('damian_truco_and_seis');
    final k = g.log.indexWhere((e) => e['t'] == 'raise' && e['s'] == 2);
    final v = g.session(k).game.viewFor(2);
    expect(v.rounds, isEmpty);
    for (var seed = 0; seed < 50; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Damian')!.style,
      ).decide(v);
      expect(a, isA<PlayCard>(), reason: 'seed $seed');
    }
  });

  test('the last card wins for sure: ask seis, always (Damian)', () {
    final g = _hand('damian_truco_and_seis');
    final k = g.log.indexWhere(
      (e) => e['s'] == 2 && e['c'] == '2o',
      g.handStarts[1],
    );
    final v = g.session(k).game.viewFor(2);
    expect(v.stakeLevel, 1);
    for (var seed = 0; seed < 50; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: personaNamed('Damian')!.style,
      ).decide(v);
      expect(a, isA<Raise>(), reason: 'seed $seed');
    }
  });

  test('their gato on the table wins the hand: no facão, they would never '
      'run (Gidalte)', () {
    final g = _hand('gidalte_facao_on_the_gato');
    final k = g.log.indexWhere((e) => e['t'] == 'raise' && e['s'] == 2);
    final v = g.session(k).game.viewFor(2);
    for (var seed = 0; seed < 200; seed++) {
      final a = TrucoBot(
        AiLevel.hard,
        random: Random(seed),
        style: BotStyle(facao: 4),
      ).decide(v);
      expect(a, isA<PlayCard>(), reason: 'seed $seed');
    }
  });

  test('they at 9: no truco that hands them the game with a hand that is '
      'good but not won (Gidalte, hard and medium)', () {
    final g = _hand('truco_with_them_at_nine');
    final start = g.handStarts[8];
    final k = g.log.indexWhere((e) => e['t'] == 'raise' && e['s'] == 2, start);
    final v = g.session(k).game.viewFor(2);
    expect(v.scoreOf(v.team.other), 9);
    for (final level in [AiLevel.hard, AiLevel.medium]) {
      for (var seed = 0; seed < 100; seed++) {
        final a = TrucoBot(
          level,
          random: Random(seed),
          style: personaNamed('Gidalte')!.style,
        ).decide(v);
        expect(a, isA<PlayCard>(), reason: '$level seed $seed');
      }
    }
  });
}
