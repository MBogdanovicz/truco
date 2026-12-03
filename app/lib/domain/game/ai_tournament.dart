import 'dart:math';

import 'personas.dart';

enum AiTournamentFormat {
  knockout('Mata-mata', 'Semifinal e final.'),
  roundRobin('Todos contra todos', 'Cada dupla joga com todas as outras.');

  const AiTournamentFormat(this.label, this.blurb);
  final String label;
  final String blurb;
}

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

/// One game to 12 between two teams (indexes in [AiTournament.teams]).
class AiMatch {
  const AiMatch({
    required this.round,
    required this.a,
    required this.b,
    this.scoreA,
    this.scoreB,
    this.gameId,
  });

  final int round;
  final int? a;
  final int? b;
  final int? scoreA;
  final int? scoreB;

  /// The game in "Mãos salvas", to watch it again.
  final String? gameId;

  bool get played => scoreA != null && scoreB != null;
  bool get ready => a != null && b != null && !played;
  bool get mine => a == 0 || b == 0;
  int? get winner => !played ? null : (scoreA! > scoreB! ? a : b);
  int? get loser => !played ? null : (scoreA! > scoreB! ? b : a);

  AiMatch copyWith({
    int? a,
    int? b,
    int? scoreA,
    int? scoreB,
    String? gameId,
  }) => AiMatch(
    round: round,
    a: a ?? this.a,
    b: b ?? this.b,
    scoreA: scoreA ?? this.scoreA,
    scoreB: scoreB ?? this.scoreB,
    gameId: gameId ?? this.gameId,
  );

  Map<String, Object?> toJson() => {
    'r': round,
    'a': a,
    'b': b,
    'sa': scoreA,
    'sb': scoreB,
    'g': gameId,
  };

  static AiMatch fromJson(Map<String, Object?> j) => AiMatch(
    round: (j['r']! as num).toInt(),
    a: (j['a'] as num?)?.toInt(),
    b: (j['b'] as num?)?.toInt(),
    scoreA: (j['sa'] as num?)?.toInt(),
    scoreB: (j['sb'] as num?)?.toInt(),
    gameId: j['g'] as String?,
  );
}

/// A row of the round-robin table.
typedef AiStanding = ({int team, int played, int wins, int balance});

/// A tournament against the computer, all on this device: the person and a
/// partner they pick, against pairs of the other computer players.
class AiTournament {
  const AiTournament({
    required this.id,
    required this.format,
    required this.teams,
    required this.matches,
  });

  final String id;
  final AiTournamentFormat format;
  final List<AiTeam> teams;
  final List<AiMatch> matches;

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
    final matches = <AiMatch>[];
    switch (format) {
      case AiTournamentFormat.knockout:
        for (var i = 0; i < size; i += 2) {
          matches.add(AiMatch(round: 1, a: order[i], b: order[i + 1]));
        }
        var round = 2;
        for (var n = size ~/ 4; n >= 1; n ~/= 2) {
          for (var i = 0; i < n; i++) {
            matches.add(AiMatch(round: round, a: null, b: null));
          }
          round++;
        }
      case AiTournamentFormat.roundRobin:
        // Circle method: one team stays, the others turn.
        final ring = [...order];
        for (var r = 1; r < size; r++) {
          for (var i = 0; i < size ~/ 2; i++) {
            matches.add(AiMatch(round: r, a: ring[i], b: ring[size - 1 - i]));
          }
          ring.insert(1, ring.removeLast());
        }
    }
    return AiTournament(id: id, format: format, teams: teams, matches: matches);
  }

  int get rounds => matches.map((m) => m.round).reduce(max);

  bool get finished => matches.every((m) => m.played);

  /// The round being played: the first with a game still to play.
  int get currentRound =>
      matches.where((m) => !m.played).map((m) => m.round).fold(rounds, min);

  /// The person's next game, if any.
  int? get myNextMatch {
    for (var i = 0; i < matches.length; i++) {
      final m = matches[i];
      if (m.ready && m.mine && m.round == currentRound) return i;
    }
    return null;
  }

  /// Computer-only games that can be played now.
  List<int> get botMatchesReady => [
    for (var i = 0; i < matches.length; i++)
      if (matches[i].ready &&
          !matches[i].mine &&
          matches[i].round == currentRound)
        i,
  ];

  /// The person is out (knockout).
  bool get eliminated =>
      format == AiTournamentFormat.knockout &&
      matches.any((m) => m.mine && m.played && m.loser == 0);

  AiTournament record(int index, int scoreA, int scoreB, {String? gameId}) {
    final list = [...matches];
    list[index] = list[index].copyWith(
      scoreA: scoreA,
      scoreB: scoreB,
      gameId: gameId,
    );
    final t = AiTournament(id: id, format: format, teams: teams, matches: list);
    return t._advanceKnockout();
  }

  /// Winners move to the next round's empty slots.
  AiTournament _advanceKnockout() {
    if (format != AiTournamentFormat.knockout) return this;
    final list = [...matches];
    for (var r = 2; r <= rounds; r++) {
      final prev = [
        for (final m in list)
          if (m.round == r - 1) m,
      ];
      final idx = [
        for (var i = 0; i < list.length; i++)
          if (list[i].round == r) i,
      ];
      for (var k = 0; k < idx.length; k++) {
        final w1 = prev[2 * k].winner, w2 = prev[2 * k + 1].winner;
        final m = list[idx[k]];
        list[idx[k]] = AiMatch(
          round: r,
          a: w1,
          b: w2,
          scoreA: m.scoreA,
          scoreB: m.scoreB,
          gameId: m.gameId,
        );
      }
    }
    return AiTournament(id: id, format: format, teams: teams, matches: list);
  }

  /// Round robin: wins first, then the balance of tentos.
  List<AiStanding> get standings {
    final rows = [
      for (var t = 0; t < teams.length; t++)
        (team: t, played: 0, wins: 0, balance: 0),
    ];
    for (final m in matches.where((m) => m.played)) {
      for (final (team, ours, theirs) in [
        (m.a!, m.scoreA!, m.scoreB!),
        (m.b!, m.scoreB!, m.scoreA!),
      ]) {
        final r = rows[team];
        rows[team] = (
          team: team,
          played: r.played + 1,
          wins: r.wins + (ours > theirs ? 1 : 0),
          balance: r.balance + ours - theirs,
        );
      }
    }
    return rows..sort(
      (x, y) => y.wins != x.wins
          ? y.wins.compareTo(x.wins)
          : y.balance.compareTo(x.balance),
    );
  }

  int? get champion {
    if (!finished) return null;
    return switch (format) {
      AiTournamentFormat.knockout => matches.last.winner,
      AiTournamentFormat.roundRobin => standings.first.team,
    };
  }

  Map<String, Object?> toJson() => {
    'id': id,
    'f': format.name,
    't': [for (final t in teams) t.toJson()],
    'm': [for (final m in matches) m.toJson()],
  };

  static AiTournament fromJson(Map<String, Object?> j) => AiTournament(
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
  );
}
