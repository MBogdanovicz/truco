import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/cards.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/scorekeeper/team.dart';

void main() {
  test('second to play, with the pé holding espadilha, keeps the salmoura', () {
    // Marcelo's hand: vira A♠ (the 2s are manilhas). Tonho led J♦; Marcelo
    // (seat 0) holds salmoura 2♦, Q♠, 5♠; Bia (seat 2, the pé) holds
    // espadilha 2♠, 4♠, 5♥.
    const rules = TrucoRules.paulista;
    const vira = Card(Rank.ace, Suit.espadas);
    int s(Card c) => rules.strength(c, vira: vira);
    const me = [
      Card(Rank.two, Suit.ouros),
      Card(Rank.queen, Suit.espadas),
      Card(Rank.five, Suit.espadas),
    ];
    const bia = [
      Card(Rank.two, Suit.espadas),
      Card(Rank.four, Suit.espadas),
      Card(Rank.five, Suit.copas),
    ];
    const led = Card(Rank.jack, Suit.ouros);
    final known = {...me, ...bia, vira, led};
    final pool = [
      for (final c in fullDeck)
        if (!known.contains(c)) c,
    ];
    final random = Random(1);
    double chance(Card first) {
      var total = 0.0;
      const n = 400;
      for (var i = 0; i < n; i++) {
        pool.shuffle(random);
        total += bestPlayValue(
          hands: [
            [for (final c in me) s(c)],
            [for (final c in pool.take(3)) s(c)],
            [for (final c in bia) s(c)],
            [for (final c in pool.skip(3).take(2)) s(c)],
          ],
          current: [(3, s(led))],
          turn: 0,
          roundWinners: const [],
          team: Team.a,
          forcedFirst: (0, s(first)),
        );
      }
      return total / n;
    }

    final salmoura = chance(me[0]);
    final five = chance(me[2]);
    expect(five, greaterThan(salmoura + 0.05));
  });
}
