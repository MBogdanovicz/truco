import 'dart:math';

import 'personas.dart';

enum AiTournamentFormat {
  knockout('Mata-mata', 'Perdeu, está fora.'),
  doubleElimination(
    'Mata-mata com repescagem',
    'Quem perde uma vez ainda tem chance; fora só com duas derrotas.',
  ),
  roundRobin('Todos contra todos', 'Cada dupla joga com todas as outras.'),
  cup(
    'Copa',
    'Fase de grupos, todos contra todos no grupo; os dois primeiros de cada '
        'grupo vão para o mata-mata.',
  );

  const AiTournamentFormat(this.label, this.blurb);
  final String label;
  final String blurb;

  /// Has a final (its series may be longer).
  bool get hasFinal => this != AiTournamentFormat.roundRobin;
}

/// "Partida única", "Melhor de 3"…
String aiBestOfLabel(int n) => n <= 1 ? 'Partida única' : 'Melhor de $n';

/// A pair at the table. Team 0 is the person and their partner.
class AiTeam {
  const AiTeam(this.players);

  /// Persona names; for team 0, only the partner.
  final List<String> players;

  String name({String me = 'Você'}) =>
      players.length == 1 ? '$me e ${players.single}' : players.join(' e ');

  Map<String, Object?> toJson() => {'p': players};
  static AiTeam fromJson(Map<String, Object?> j) =>
      AiTeam((j['p']! as List).cast<String>());
}

/// Where a team of a match comes from: the winner or the loser of another
/// match (by index), the first grand final ("reset": the second final,
/// played only if the team from the repescagem wins the first), or (copa)
/// a place in a group's table ([place] set, [match] is the group).
class AiSource {
  const AiSource({
    required this.match,
    this.loser = false,
    this.reset = false,
    this.place,
  });

  /// The group [group] team that ends in [place] (1 or 2).
  const AiSource.group(int group, int this.place)
    : match = group,
      loser = false,
      reset = false;

  final int match;
  final bool loser;
  final bool reset;
  final int? place;

  Map<String, Object?> toJson() => {
    'm': match,
    if (loser) 'l': true,
    if (reset) 'r': true,
    if (place != null) 'p': place,
  };
  static AiSource fromJson(Map<String, Object?> j) => AiSource(
    match: (j['m']! as num).toInt(),
    loser: j['l'] == true,
    reset: j['r'] == true,
    place: (j['p'] as num?)?.toInt(),
  );
}

/// Copa: "Grupo A", "Grupo B"…
String aiGroupName(int g) => 'Grupo ${String.fromCharCode(65 + g)}';

enum AiBracket { main, losers, finals, groups }

/// A series (one game or best of 3/5) between two teams (indexes in
/// [AiTournament.teams]).
class AiMatch {
  const AiMatch({
    required this.round,
    this.a,
    this.b,
    this.bracket = AiBracket.main,
    this.sources = const [null, null],
    this.bestOf = 1,
    this.games = const [],
    this.skipped = false,
    this.shutoutEnds = false,
    this.group,
  });

  /// Copa: the group of a group-stage match.
  final int? group;

  /// Order of play (double elimination: losers' rounds after 100, finals
  /// after 200; copa: the knockout after 10).
  final int round;
  final int? a;
  final int? b;
  final AiBracket bracket;
  final List<AiSource?> sources;
  final int bestOf;

  /// Games played: (score of a, score of b, saved game id).
  final List<({int a, int b, String? gameId})> games;

  /// The second grand final when it isn't needed.
  final bool skipped;

  /// "12 × 0 elimina": in a series, a game won 12 × 0 ends it at once.
  final bool shutoutEnds;

  int get need => bestOf ~/ 2 + 1;
  int get winsA => games.where((g) => g.a > g.b).length;
  int get winsB => games.where((g) => g.b > g.a).length;

  /// The side (true: a) that won a game 12 × 0, when that ends the series.
  bool? get _shutout {
    if (!shutoutEnds || bestOf <= 1) return null;
    for (final g in games) {
      if (g.b == 0 && g.a > 0) return true;
      if (g.a == 0 && g.b > 0) return false;
    }
    return null;
  }

  bool get _aWon => _shutout ?? winsA >= need;
  bool get played =>
      skipped || _shutout != null || winsA >= need || winsB >= need;
  bool get ready => a != null && b != null && !played;
  bool get mine => a == 0 || b == 0;
  int? get winner => skipped || !played ? null : (_aWon ? a : b);
  int? get loser => skipped || !played ? null : (_aWon ? b : a);

  /// The series so far, e.g. "12 × 7" or "2 × 1 (12 × 7, 5 × 12, 12 × 9)".
  String get scoreLine {
    if (games.isEmpty) return '';
    final list = [for (final g in games) '${g.a} × ${g.b}'];
    return bestOf <= 1 ? list.single : '$winsA × $winsB (${list.join(', ')})';
  }

  AiMatch copyWith({
    int? a,
    int? b,
    List<({int a, int b, String? gameId})>? games,
    bool? skipped,
  }) => AiMatch(
    round: round,
    a: a ?? this.a,
    b: b ?? this.b,
    bracket: bracket,
    sources: sources,
    bestOf: bestOf,
    games: games ?? this.games,
    skipped: skipped ?? this.skipped,
    shutoutEnds: shutoutEnds,
    group: group,
  );

  AiMatch withShutoutRule() => AiMatch(
    round: round,
    a: a,
    b: b,
    bracket: bracket,
    sources: sources,
    bestOf: bestOf,
    games: games,
    skipped: skipped,
    shutoutEnds: bestOf > 1,
    group: group,
  );

  Map<String, Object?> toJson() => {
    'r': round,
    'a': a,
    'b': b,
    if (bracket != AiBracket.main) 'k': bracket.name,
    if (sources.any((s) => s != null))
      's': [for (final s in sources) s?.toJson()],
    if (bestOf != 1) 'bo': bestOf,
    if (games.isNotEmpty)
      'g': [
        for (final g in games) {'a': g.a, 'b': g.b, 'id': g.gameId},
      ],
    if (skipped) 'x': true,
    if (shutoutEnds) 'z': true,
    if (group != null) 'gr': group,
  };

  static AiMatch fromJson(Map<String, Object?> j) => AiMatch(
    round: (j['r']! as num).toInt(),
    a: (j['a'] as num?)?.toInt(),
    b: (j['b'] as num?)?.toInt(),
    bracket: AiBracket.values.asNameMap()[j['k']] ?? AiBracket.main,
    sources: [
      for (final s in (j['s'] as List?) ?? const [null, null])
        s == null
            ? null
            : AiSource.fromJson((s as Map).cast<String, Object?>()),
    ],
    bestOf: (j['bo'] as num?)?.toInt() ?? 1,
    games: [
      for (final g in (j['g'] as List?) ?? const [])
        (
          a: ((g as Map)['a']! as num).toInt(),
          b: (g['b']! as num).toInt(),
          gameId: g['id'] as String?,
        ),
    ],
    skipped: j['x'] == true,
    shutoutEnds: j['z'] == true,
    group: (j['gr'] as num?)?.toInt(),
  );
}

/// A row of the round-robin table.
typedef AiStanding = ({int team, int played, int wins, int games, int balance});

/// A tournament against the computer, all on this device: the person and a
/// partner they pick, against pairs of the other computer players.
class AiTournament {
  const AiTournament({
    required this.id,
    required this.format,
    required this.teams,
    required this.matches,
    this.randomPartner = false,
  });

  final String id;
  final AiTournamentFormat format;
  final List<AiTeam> teams;
  final List<AiMatch> matches;

  /// The partner was drawn by the app ("Sorteado").
  final bool randomPartner;

  AiTournament _with(List<AiMatch> list) => AiTournament(
    id: id,
    format: format,
    teams: teams,
    matches: list,
    randomPartner: randomPartner,
  );

  /// How many teams fit with the players there are (the person's partner
  /// is one of them): 8 once there are 15 players, otherwise 4.
  static int get maxTeams {
    final pairs = 1 + (personas.length - 1) ~/ 2;
    return pairs >= 8 ? 8 : 4;
  }

  static AiTournament create({
    required String id,
    required AiTournamentFormat format,
    required String partner,
    required Random random,
    int? teamCount,
    int bestOf = 1,
    int finalBestOf = 1,
    bool shutoutEnds = false,
    bool randomPartner = false,
  }) {
    final others = [
      for (final p in personas)
        if (p.name != partner) p.name,
    ]..shuffle(random);
    final size = teamCount == null ? maxTeams : min(teamCount, maxTeams);
    final teams = [
      AiTeam([partner]),
      for (var i = 0; i < size - 1; i++)
        AiTeam([others[2 * i], others[2 * i + 1]]),
    ];
    // Seeds in a random order, so the first opponent changes.
    final order = [for (var i = 0; i < size; i++) i]..shuffle(random);
    final built = switch (format) {
      AiTournamentFormat.knockout => _knockout(order, bestOf, finalBestOf),
      AiTournamentFormat.doubleElimination => _double(
        order,
        bestOf,
        finalBestOf,
      ),
      AiTournamentFormat.roundRobin => _roundRobin(order, bestOf),
      AiTournamentFormat.cup => _cup(order, bestOf, finalBestOf),
    };
    // Never in a round robin (nor a copa's groups): the table counts wins.
    final shutout = shutoutEnds && format != AiTournamentFormat.roundRobin;
    final matches = [
      for (final m in built)
        shutout && m.group == null ? m.withShutoutRule() : m,
    ];
    return AiTournament(
      id: id,
      format: format,
      teams: teams,
      matches: matches,
      randomPartner: randomPartner,
    )._resolve();
  }

  static List<AiMatch> _knockout(List<int> order, int bestOf, int finalBo) {
    final out = <AiMatch>[];
    var prev = <int>[];
    for (var i = 0; i < order.length; i += 2) {
      prev.add(out.length);
      out.add(AiMatch(round: 1, a: order[i], b: order[i + 1], bestOf: bestOf));
    }
    var round = 2;
    while (prev.length > 1) {
      final next = <int>[];
      for (var i = 0; i < prev.length; i += 2) {
        next.add(out.length);
        out.add(
          AiMatch(
            round: round,
            sources: [
              AiSource(match: prev[i]),
              AiSource(match: prev[i + 1]),
            ],
            bestOf: prev.length == 2 ? finalBo : bestOf,
          ),
        );
      }
      prev = next;
      round++;
    }
    return out;
  }

  /// The same bracket as the online repescagem: losing twice is out, and
  /// the grand final is played again if the team from the repescagem wins.
  static List<AiMatch> _double(List<int> order, int bestOf, int finalBo) {
    final out = <AiMatch>[];
    int add(AiMatch m) {
      out.add(m);
      return out.length - 1;
    }

    final wb = <List<int>>[
      [
        for (var i = 0; i < order.length; i += 2)
          add(AiMatch(round: 1, a: order[i], b: order[i + 1], bestOf: bestOf)),
      ],
    ];
    final k = (log(order.length) / ln2).round();
    for (var r = 2; r <= k; r++) {
      final prev = wb[r - 2];
      wb.add([
        for (var i = 0; i < prev.length ~/ 2; i++)
          add(
            AiMatch(
              round: r,
              sources: [
                AiSource(match: prev[2 * i]),
                AiSource(match: prev[2 * i + 1]),
              ],
              bestOf: bestOf,
            ),
          ),
      ]);
    }
    var lr = 1;
    var lb = [
      for (var i = 0; i < wb[0].length ~/ 2; i++)
        add(
          AiMatch(
            round: 100 + lr,
            bracket: AiBracket.losers,
            sources: [
              AiSource(match: wb[0][2 * i], loser: true),
              AiSource(match: wb[0][2 * i + 1], loser: true),
            ],
            bestOf: bestOf,
          ),
        ),
    ];
    for (var j = 1; j <= k - 1; j++) {
      lr++;
      final down = wb[j];
      lb = [
        for (var i = 0; i < lb.length; i++)
          add(
            AiMatch(
              round: 100 + lr,
              bracket: AiBracket.losers,
              sources: [
                AiSource(match: lb[i]),
                AiSource(
                  match: j.isOdd ? down[down.length - 1 - i] : down[i],
                  loser: true,
                ),
              ],
              bestOf: bestOf,
            ),
          ),
      ];
      if (j < k - 1) {
        lr++;
        lb = [
          for (var i = 0; i < lb.length ~/ 2; i++)
            add(
              AiMatch(
                round: 100 + lr,
                bracket: AiBracket.losers,
                sources: [
                  AiSource(match: lb[2 * i]),
                  AiSource(match: lb[2 * i + 1]),
                ],
                bestOf: bestOf,
              ),
            ),
        ];
      }
    }
    final grand = add(
      AiMatch(
        round: 200,
        bracket: AiBracket.finals,
        sources: [
          AiSource(match: wb[k - 1][0]),
          AiSource(match: lb[0]),
        ],
        bestOf: finalBo,
      ),
    );
    add(
      AiMatch(
        round: 201,
        bracket: AiBracket.finals,
        sources: [
          AiSource(match: grand, reset: true),
          AiSource(match: grand, reset: true),
        ],
        bestOf: finalBo,
      ),
    );
    return out;
  }

  static List<AiMatch> _roundRobin(List<int> order, int bestOf, {int? group}) {
    final size = order.length;
    final ring = [...order];
    final out = <AiMatch>[];
    for (var r = 1; r < size; r++) {
      for (var i = 0; i < size ~/ 2; i++) {
        out.add(
          AiMatch(
            round: r,
            a: ring[i],
            b: ring[size - 1 - i],
            bestOf: bestOf,
            group: group,
            bracket: group == null ? AiBracket.main : AiBracket.groups,
          ),
        );
      }
      ring.insert(1, ring.removeLast());
    }
    return out;
  }

  /// Copa: groups of 4, everyone against everyone in the group; the first
  /// two of each go to a crossed knockout (1º A × 2º B, 1º B × 2º A…). A
  /// single group sends its first two to the final.
  static List<AiMatch> _cup(List<int> order, int bestOf, int finalBo) {
    final groups = max(1, order.length ~/ 4);
    final out = <AiMatch>[
      for (var g = 0; g < groups; g++)
        ..._roundRobin(
          order.sublist(g * 4, min(order.length, g * 4 + 4)),
          bestOf,
          group: g,
        ),
    ];
    var prev = <int>[];
    if (groups == 1) {
      out.add(
        AiMatch(
          round: 11,
          sources: const [AiSource.group(0, 1), AiSource.group(0, 2)],
          bestOf: finalBo,
        ),
      );
      return out;
    }
    for (var g = 0; g < groups; g += 2) {
      for (final (x, y) in [(g, g + 1), (g + 1, g)]) {
        prev.add(out.length);
        out.add(
          AiMatch(
            round: 11,
            sources: [AiSource.group(x, 1), AiSource.group(y, 2)],
            bestOf: groups == 1 ? finalBo : bestOf,
          ),
        );
      }
    }
    var round = 12;
    while (prev.length > 1) {
      final next = <int>[];
      for (var i = 0; i < prev.length; i += 2) {
        next.add(out.length);
        out.add(
          AiMatch(
            round: round,
            sources: [
              AiSource(match: prev[i]),
              AiSource(match: prev[i + 1]),
            ],
            bestOf: prev.length == 2 ? finalBo : bestOf,
          ),
        );
      }
      prev = next;
      round++;
    }
    return out;
  }

  /// Fills the teams that earlier results decide, and skips the second
  /// grand final when the first one was won from the winners' side.
  AiTournament _resolve() {
    final list = [...matches];
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < list.length; i++) {
        final m = list[i];
        if (m.played) continue;
        final s0 = m.sources[0], s1 = m.sources[1];
        if (s0 != null && s0.reset) {
          final g = list[s0.match];
          if (!g.played) continue;
          // The first final's winner came from the winners' side (a): done.
          if (g.winner == g.a) {
            list[i] = m.copyWith(skipped: true);
            changed = true;
          } else if (m.a == null) {
            list[i] = m.copyWith(a: g.a, b: g.b);
            changed = true;
          }
          continue;
        }
        int? from(AiSource? s) {
          if (s == null) return null;
          if (s.place != null) {
            final games = list.where((x) => x.group == s.match);
            if (!games.every((x) => x.played)) return null;
            return _table(games).elementAtOrNull(s.place! - 1)?.team;
          }
          final src = list[s.match];
          return s.loser ? src.loser : src.winner;
        }

        final a = m.a ?? from(s0), b = m.b ?? from(s1);
        if (a != m.a || b != m.b) {
          list[i] = m.copyWith(a: a, b: b);
          changed = true;
        }
      }
    }
    return _with(list);
  }

  bool get finished => matches.every((m) => m.played);

  /// The person's next series, if any: the first one ready, in order.
  int? get myNextMatch {
    if (eliminated) return null;
    final order = [for (var i = 0; i < matches.length; i++) i]
      ..sort((x, y) => matches[x].round.compareTo(matches[y].round));
    for (final i in order) {
      if (matches[i].ready && matches[i].mine) return i;
    }
    return null;
  }

  /// Computer-only series that can be played now.
  List<int> get botMatchesReady => [
    for (var i = 0; i < matches.length; i++)
      if (matches[i].ready && !matches[i].mine) i,
  ];

  /// The person is out (knockout: one loss; repescagem: two).
  bool get eliminated {
    final losses = matches.where((m) => m.played && m.loser == 0).length;
    return switch (format) {
      AiTournamentFormat.knockout => losses >= 1,
      AiTournamentFormat.doubleElimination => losses >= 2,
      AiTournamentFormat.roundRobin => false,
      AiTournamentFormat.cup =>
        matches.any((m) => m.group == null && m.played && m.loser == 0) ||
            _outOfGroup,
    };
  }

  /// One game of a series, [scoreA] for its team a.
  AiTournament record(int index, int scoreA, int scoreB, {String? gameId}) {
    final list = [...matches];
    final m = list[index];
    list[index] = m.copyWith(
      games: [...m.games, (a: scoreA, b: scoreB, gameId: gameId)],
    );
    return _with(list)._resolve();
  }

  /// The person's group is over and they didn't make the first two.
  bool get _outOfGroup {
    final mine = matches.where((m) => m.group != null && m.mine);
    if (mine.isEmpty || !mine.every((m) => m.played)) return false;
    final g = mine.first.group;
    final table = groupStandings(g!);
    return table.indexWhere((r) => r.team == 0) >= 2;
  }

  /// Copa: the groups, in order.
  int get groupCount => matches.map((m) => m.group ?? -1).fold(-1, max) + 1;

  /// Copa: a group's table.
  List<AiStanding> groupStandings(int group) =>
      _table(matches.where((m) => m.group == group));

  /// Round robin: wins first, then confronto direto, then the balance.
  List<AiStanding> get standings => _table(matches);

  /// Series won, then the balance of games in the series, then the series
  /// between the teams still level (confronto direto), then the balance of
  /// tentos, of the teams in [list].
  static List<AiStanding> _table(Iterable<AiMatch> list) {
    final ids = <int>{
      for (final m in list) ...[?m.a, ?m.b],
    }.toList()..sort();
    final rows = {
      for (final t in ids)
        t: (team: t, played: 0, wins: 0, games: 0, balance: 0),
    };
    for (final m in list.where((m) => m.played && !m.skipped)) {
      final ours = m.games.fold(0, (s, g) => s + g.a);
      final theirs = m.games.fold(0, (s, g) => s + g.b);
      for (final (team, plus, minus, won, games) in [
        (m.a!, ours, theirs, m.winner == m.a, m.winsA - m.winsB),
        (m.b!, theirs, ours, m.winner == m.b, m.winsB - m.winsA),
      ]) {
        final r = rows[team]!;
        rows[team] = (
          team: team,
          played: r.played + 1,
          wins: r.wins + (won ? 1 : 0),
          games: r.games + games,
          balance: r.balance + plus - minus,
        );
      }
    }
    // Among teams level on wins, the games between them come first
    // (confronto direto).
    final all = rows.values.toList();
    final direct = {
      for (final r in all)
        r.team: () {
          final level = {
            for (final o in all)
              if (o.wins == r.wins && o.games == r.games) o.team,
          };
          return list
              .where(
                (m) =>
                    m.played &&
                    !m.skipped &&
                    m.winner == r.team &&
                    level.contains(m.a) &&
                    level.contains(m.b),
              )
              .length;
        }(),
    };
    return all..sort(
      (x, y) => y.wins != x.wins
          ? y.wins.compareTo(x.wins)
          : y.games != x.games
          ? y.games.compareTo(x.games)
          : direct[y.team] != direct[x.team]
          ? direct[y.team]!.compareTo(direct[x.team]!)
          : y.balance.compareTo(x.balance),
    );
  }

  int? get champion {
    if (!finished) return null;
    return switch (format) {
      AiTournamentFormat.roundRobin => standings.first.team,
      AiTournamentFormat.knockout ||
      AiTournamentFormat.cup => matches.last.winner,
      AiTournamentFormat.doubleElimination =>
        matches.last.skipped
            ? matches[matches.length - 2].winner
            : matches.last.winner,
    };
  }

  Map<String, Object?> toJson() => {
    'v': 2,
    'id': id,
    'f': format.name,
    't': [for (final t in teams) t.toJson()],
    'm': [for (final m in matches) m.toJson()],
    if (randomPartner) 'rp': true,
  };

  /// Null for a tournament saved by an older version (started over).
  static AiTournament? fromJson(Map<String, Object?> j) {
    if (j['v'] != 2) return null;
    return AiTournament(
      id: j['id']! as String,
      format: AiTournamentFormat.values.byName(j['f']! as String),
      teams: [
        for (final t in j['t']! as List)
          AiTeam.fromJson((t as Map).cast<String, Object?>()),
      ],
      matches: [
        for (final m in j['m']! as List)
          AiMatch.fromJson((m as Map).cast<String, Object?>()),
      ],
      randomPartner: j['rp'] == true,
    );
  }
}
