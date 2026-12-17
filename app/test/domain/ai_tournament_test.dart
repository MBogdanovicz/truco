import 'dart:math';

import 'package:flutter_test/flutter_test.dart';
import 'package:truco/data/ai_tournament_repository.dart';
import 'package:truco/domain/achievements.dart';
import 'package:truco/domain/game/ai_tournament.dart';
import 'package:truco/domain/game/ai_tournament_feats.dart';
import 'package:truco/domain/game/rules.dart';

void main() {
  /// Plays everything: the person's games end [myScore], the computers'
  /// 12 × 7 for team a.
  AiTournament playAll(AiTournament t, {required bool iWin}) {
    var guard = 0;
    while (!t.finished && guard++ < 500) {
      final mine = t.myNextMatch;
      if (mine != null) {
        final m = t.matches[mine];
        final us = iWin ? 12 : 5, them = iWin ? 5 : 12;
        t = t.record(mine, m.a == 0 ? us : them, m.a == 0 ? them : us);
        continue;
      }
      final bots = t.botMatchesReady;
      if (bots.isEmpty) break;
      for (final i in bots) {
        t = t.record(i, 12, 7);
      }
    }
    return t;
  }

  AiTournament create(
    AiTournamentFormat f,
    int teams, {
    int bestOf = 1,
    int finalBestOf = 1,
    int seed = 1,
  }) => AiTournament.create(
    id: '$f$teams',
    format: f,
    partner: 'Bia',
    random: Random(seed),
    teamCount: teams,
    bestOf: bestOf,
    finalBestOf: finalBestOf,
  );

  test('knockout of 4 and 8: everyone different, a champion', () {
    for (final n in [4, 8]) {
      final t = create(AiTournamentFormat.knockout, n);
      expect(t.teams, hasLength(n));
      expect({
        for (final team in t.teams) ...team.players,
      }, hasLength(2 * n - 1));
      expect(t.matches, hasLength(n - 1));
      expect(playAll(t, iWin: true).champion, 0);
      final lost = playAll(t, iWin: false);
      expect(lost.eliminated, isTrue);
      expect(lost.finished, isTrue);
      expect(lost.champion, isNot(0));
    }
  });

  test('round robin: everyone plays everyone once', () {
    final t = create(AiTournamentFormat.roundRobin, 4);
    final pairs = {
      for (final m in t.matches) {m.a, m.b},
    };
    expect(pairs, hasLength(6));
    final done = playAll(t, iWin: true);
    expect(done.standings.first.team, 0);
    expect(done.champion, 0);
    expect(AiTournament.fromJson(done.toJson())!.champion, 0);
  });

  test('repescagem: one loss is not the end; the grand final may repeat', () {
    for (final n in [4, 8]) {
      final t = create(AiTournamentFormat.doubleElimination, n);
      // Winning everything: champion without the second final.
      final won = playAll(t, iWin: true);
      expect(won.champion, 0);
      expect(won.matches.last.skipped, isTrue);
      // Losing the first game, then winning everything: through the
      // repescagem, and the grand final is played twice.
      var u = t;
      final first = u.myNextMatch!;
      final m = u.matches[first];
      u = u.record(first, m.a == 0 ? 5 : 12, m.a == 0 ? 12 : 5);
      expect(u.eliminated, isFalse);
      u = playAll(u, iWin: true);
      expect(u.champion, 0);
      expect(u.matches.last.skipped, isFalse);
      // Two losses: out.
      final out = playAll(t, iWin: false);
      expect(out.eliminated, isTrue);
      expect(out.finished, isTrue);
    }
  });

  test('series: best of 3, the final best of 5', () {
    final t = create(AiTournamentFormat.knockout, 4, bestOf: 3, finalBestOf: 5);
    expect(t.matches.first.bestOf, 3);
    expect(t.matches.last.bestOf, 5);
    var u = t;
    final mine = u.myNextMatch!;
    final m = u.matches[mine];
    u = u.record(mine, m.a == 0 ? 12 : 3, m.a == 0 ? 3 : 12);
    expect(u.matches[mine].played, isFalse);
    expect(u.myNextMatch, mine);
    u = u.record(mine, m.a == 0 ? 12 : 3, m.a == 0 ? 3 : 12);
    expect(u.matches[mine].played, isTrue);
    expect(u.matches[mine].winner, 0);
    final done = playAll(u, iWin: true);
    expect(done.champion, 0);
    expect(done.matches.last.games, hasLength(3));
  });

  test('copa: groups of 4, the first two cross into the knockout', () {
    for (final (n, matches) in [(8, 12 + 3), (4, 6 + 1)]) {
      final t = create(AiTournamentFormat.cup, n, finalBestOf: 3);
      expect(t.matches, hasLength(matches));
      expect(t.groupCount, n ~/ 4);
      expect(t.matches.last.bestOf, 3);
      final won = playAll(t, iWin: true);
      expect(won.champion, 0);
      final lost = playAll(t, iWin: false);
      expect(lost.eliminated, isTrue);
      expect(lost.finished, isTrue);
      expect(lost.champion, isNot(0));
      if (n == 8) {
        // Semifinals: 1º A × 2º B and 1º B × 2º A.
        final semis = won.matches.where((m) => m.round == 11).toList();
        expect(semis, hasLength(2));
        int groupOf(int team) => won.matches
            .firstWhere((m) => m.group != null && (m.a == team || m.b == team))
            .group!;
        for (final m in semis) {
          expect(groupOf(m.a!), isNot(groupOf(m.b!)));
        }
      }
    }
    // Saved and read back.
    final t = playAll(create(AiTournamentFormat.cup, 8), iWin: true);
    expect(AiTournament.fromJson(t.toJson())!.champion, 0);
  });

  test('achievements of a title against the computer', () {
    final cup = playAll(
      AiTournament.create(
        id: 'c',
        format: AiTournamentFormat.cup,
        partner: 'Bia',
        random: Random(2),
        teamCount: 8,
        finalBestOf: 5,
        randomPartner: true,
      ),
      iWin: true,
    );
    expect(
      aiChampionFeats(cup),
      containsAll([
        Achievement.cpuChampion,
        Achievement.cpuCup,
        Achievement.cpuEight,
        Achievement.cpuUnbeaten,
        Achievement.cpuBo5Final,
        Achievement.cpuRandomPartner,
      ]),
    );
    expect(aiChampionFeats(cup), isNot(contains(Achievement.cpuKnockout)));
    // Through the repescagem: "Volta por cima", not unbeaten.
    var de = create(AiTournamentFormat.doubleElimination, 4);
    final first = de.myNextMatch!;
    final m = de.matches[first];
    de = de.record(first, m.a == 0 ? 5 : 12, m.a == 0 ? 12 : 5);
    de = playAll(de, iWin: true);
    expect(aiChampionFeats(de), contains(Achievement.cpuDouble));
    // "Sem segunda chance" not after falling to the repescagem...
    expect(aiChampionFeats(de), isNot(contains(Achievement.cpuKnockout)));
    // ...but yes when never losing a series there.
    expect(
      aiChampionFeats(
        playAll(create(AiTournamentFormat.doubleElimination, 4), iWin: true),
      ),
      contains(Achievement.cpuKnockout),
    );
    expect(aiChampionFeats(de), isNot(contains(Achievement.cpuUnbeaten)));
    // Lost: nothing.
    expect(
      aiChampionFeats(
        playAll(create(AiTournamentFormat.knockout, 4), iWin: false),
      ),
      isEmpty,
    );
    // Counting titles: once each, formats and partners.
    var titles = const AiTitles().plus(cup).plus(cup).plus(de);
    expect(titles.titles, 2);
    expect(titles.feats, isNot(contains(Achievement.cpuAllFormats)));
    for (final f in [
      AiTournamentFormat.knockout,
      AiTournamentFormat.roundRobin,
    ]) {
      titles = titles.plus(playAll(create(f, 4, seed: 9), iWin: true));
    }
    expect(titles.feats, contains(Achievement.cpuAllFormats));
    expect(AiTitles.fromJson(titles.toJson()).titles, titles.titles);
  });

  test('old saved tournaments are dropped', () {
    expect(AiTournament.fromJson({'id': '1', 'f': 'knockout'}), isNull);
  });

  test('computer-only games play out to 12', () {
    final t = create(AiTournamentFormat.knockout, 4, seed: 3);
    final r = simulateAiMatch(
      t.teams[1],
      t.teams[2],
      TrucoRules.paulista,
      Random(3),
    );
    expect(max(r.scoreA, r.scoreB), greaterThanOrEqualTo(12));
    expect(r.game.botOnly, isTrue);
  });

  test('12 × 0 ends a series at once, only with the rule on', () {
    AiTournament make(bool rule) => AiTournament.create(
      id: 'z',
      format: AiTournamentFormat.knockout,
      partner: 'Bia',
      random: Random(5),
      teamCount: 4,
      bestOf: 3,
      finalBestOf: 3,
      shutoutEnds: rule,
    );
    for (final rule in [true, false]) {
      var t = make(rule);
      final i = t.myNextMatch!;
      final m = t.matches[i];
      t = t.record(i, m.a == 0 ? 12 : 0, m.a == 0 ? 0 : 12);
      expect(t.matches[i].played, rule);
      if (rule) expect(t.matches[i].winner, 0);
    }
    // A single game is never affected.
    final single = AiTournament.create(
      id: 's',
      format: AiTournamentFormat.knockout,
      partner: 'Bia',
      random: Random(5),
      teamCount: 4,
      shutoutEnds: true,
    );
    expect(single.matches.first.shutoutEnds, isFalse);
  });
}
