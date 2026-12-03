import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/data/ai_tournament_repository.dart';
import 'package:truco/domain/game/ai_tournament.dart';
import 'package:truco/domain/game/rules.dart';

void main() {
  AiTournament playAll(AiTournament t, {required bool iWin}) {
    var guard = 0;
    while (!t.finished && guard++ < 20) {
      final mine = t.myNextMatch;
      if (mine != null) {
        final m = t.matches[mine];
        final us = iWin ? 12 : 5, them = iWin ? 5 : 12;
        t = t.record(mine, m.a == 0 ? us : them, m.a == 0 ? them : us);
        continue;
      }
      for (final i in t.botMatchesReady) {
        t = t.record(i, 12, 7);
      }
    }
    return t;
  }

  test('knockout of 4: semifinals, final, champion', () {
    final t = AiTournament.create(
      id: '1',
      format: AiTournamentFormat.knockout,
      partner: 'Bia',
      random: Random(1),
      teamCount: 4,
    );
    expect(t.teams, hasLength(4));
    expect(t.teams[0].players, ['Bia']);
    final names = {for (final team in t.teams) ...team.players};
    expect(names, hasLength(7));
    expect(t.matches, hasLength(3));
    final won = playAll(t, iWin: true);
    expect(won.champion, 0);
    final lost = playAll(t, iWin: false);
    expect(lost.eliminated, isTrue);
    expect(lost.finished, isTrue);
    expect(lost.champion, isNot(0));
  });

  test('round robin of 4: three rounds, everyone plays everyone', () {
    final t = AiTournament.create(
      id: '2',
      format: AiTournamentFormat.roundRobin,
      partner: 'Marta',
      random: Random(2),
      teamCount: 4,
    );
    expect(t.rounds, 3);
    final pairs = {
      for (final m in t.matches) {m.a, m.b},
    };
    expect(pairs, hasLength(6));
    final done = playAll(t, iWin: true);
    expect(done.standings.first.team, 0);
    expect(done.champion, 0);
    final json = AiTournament.fromJson(done.toJson());
    expect(json.champion, 0);
  });

  test('computer-only games play out to 12', () {
    final t = AiTournament.create(
      id: '3',
      format: AiTournamentFormat.knockout,
      partner: 'Zeca',
      random: Random(3),
    );
    final r = simulateAiMatch(
      t.teams[1],
      t.teams[2],
      TrucoRules.paulista,
      Random(3),
    );
    expect(max(r.scoreA, r.scoreB), greaterThanOrEqualTo(12));
    expect(
      r.game.session().game.scores.values.reduce(max),
      greaterThanOrEqualTo(12),
    );
  });

  test('8 teams: quarterfinals, all different people', () {
    final t = AiTournament.create(
      id: '4',
      format: AiTournamentFormat.knockout,
      partner: 'Cido',
      random: Random(4),
      teamCount: 8,
    );
    expect(t.teams, hasLength(8));
    expect({for (final team in t.teams) ...team.players}, hasLength(15));
    expect(t.matches, hasLength(7));
    expect(t.rounds, 3);
    expect(playAll(t, iWin: true).champion, 0);
  });
}
