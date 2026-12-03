import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/personas.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/truco_game.dart';

void main() {
  test('three players per level, drawn without repeats', () {
    for (final level in AiLevel.values) {
      expect(personasOf(level).length, greaterThanOrEqualTo(6));
    }
    final r = Random(1);
    for (var i = 0; i < 50; i++) {
      final p = drawPersonas(AiLevel.medium, AiLevel.medium, r);
      expect({p.partner, p.right, p.left}, hasLength(3));
    }
  });

  test('styles change how often they call truco', () {
    int calls(BotStyle style) {
      var n = 0;
      for (var seed = 0; seed < 300; seed++) {
        final g = TrucoGame(rules: TrucoRules.paulista, seed: seed);
        final bot = TrucoBot(AiLevel.easy, random: Random(seed), style: style);
        if (bot.decide(g.viewFor(g.turn)) is Raise) n++;
      }
      return n;
    }

    final zeca = personaNamed('Zeca')!.style;
    expect(calls(zeca), greaterThan(calls(BotStyle.neutral) * 2));
  });
}
