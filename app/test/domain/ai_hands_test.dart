import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/data/hand_history.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/personas.dart';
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
}
