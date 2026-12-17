import '../achievements.dart';
import 'ai.dart';
import 'ai_tournament.dart';
import 'personas.dart';

/// Titles won against the computer on this device (for the achievements
/// that count them).
class AiTitles {
  const AiTitles({
    this.counted = const {},
    this.formats = const {},
    this.partners = const {},
  });

  /// Tournaments already counted (their ids).
  final Set<String> counted;

  /// Formats won (AiTournamentFormat names).
  final Set<String> formats;

  /// Partners the person was champion with.
  final Set<String> partners;

  int get titles => counted.length;

  /// After winning [t] (counted once).
  AiTitles plus(AiTournament t) => counted.contains(t.id)
      ? this
      : AiTitles(
          counted: {...counted, t.id},
          formats: {...formats, t.format.name},
          partners: {...partners, t.teams[0].players.single},
        );

  Map<String, Object?> toJson() => {
    'c': counted.toList(),
    'f': formats.toList(),
    'p': partners.toList(),
  };

  static AiTitles fromJson(Map<String, Object?> j) => AiTitles(
    counted: {...((j['c'] as List?) ?? const []).cast<String>()},
    formats: {...((j['f'] as List?) ?? const []).cast<String>()},
    partners: {...((j['p'] as List?) ?? const []).cast<String>()},
  );

  /// Achievements of the titles so far (not of a single tournament).
  Set<Achievement> get feats => {
    if (titles >= 1) Achievement.cpuChampion,
    if (titles >= 5) Achievement.cpuChampion5,
    if (titles >= 25) Achievement.cpuChampion25,
    if (partners.length >= 10) Achievement.cpuPartners10,
    if (formats.containsAll([
      for (final f in AiTournamentFormat.values) f.name,
    ]))
      Achievement.cpuAllFormats,
  };
}

/// What winning [t] (the person's team, 0, is the champion) unlocks.
Set<Achievement> aiChampionFeats(AiTournament t) {
  if (t.champion != 0) return const {};
  final mine = t.matches.where((m) => m.mine && !m.skipped && m.played);
  final lostGame = mine.any(
    (m) => m.games.any((g) => m.a == 0 ? g.b > g.a : g.a > g.b),
  );
  final lostSeries = mine.any((m) => m.loser == 0);
  final last = t.matches.lastWhere((m) => !m.skipped);
  final finalMatch = t.format == AiTournamentFormat.roundRobin ? null : last;
  final partner = personaNamed(t.teams[0].players.single);
  return {
    Achievement.cpuChampion,
    switch (t.format) {
      AiTournamentFormat.knockout => Achievement.cpuKnockout,
      AiTournamentFormat.roundRobin => Achievement.cpuRoundRobin,
      AiTournamentFormat.cup => Achievement.cpuCup,
      // Only without falling to the repescagem.
      AiTournamentFormat.doubleElimination =>
        lostSeries ? Achievement.cpuChampion : Achievement.cpuKnockout,
    },
    if (t.format == AiTournamentFormat.doubleElimination && lostSeries)
      Achievement.cpuDouble,
    if (t.teams.length >= 8) Achievement.cpuEight,
    if (!lostGame) Achievement.cpuUnbeaten,
    if (finalMatch != null && finalMatch.mine && finalMatch.bestOf == 5)
      Achievement.cpuBo5Final,
    if (finalMatch != null &&
        finalMatch.mine &&
        finalMatch.games.any(
          (g) => finalMatch.a == 0 ? g.a > 0 && g.b == 0 : g.b > 0 && g.a == 0,
        ))
      Achievement.cpuShutoutFinal,
    if (t.randomPartner) Achievement.cpuRandomPartner,
    if (partner?.level == AiLevel.easy) Achievement.cpuEasyPartner,
  };
}
