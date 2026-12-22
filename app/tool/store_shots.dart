// Screens for the Play Store listing, with made-up players and data.
//
// Build: flutter build web -t tool/store_shots.dart --no-web-resources-cdn
//   --dart-define=APP_STYLE=material
// then open #/<route>?cena=<scene> (see [_scene]). Nothing here talks to a
// server: the signed-in person, the online room and the tournaments are
// fakes.
import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:truco/app.dart';
import 'package:truco/data/auth_repository.dart';
import 'package:truco/data/entitlements.dart';
import 'package:truco/data/game_room_repository.dart';
import 'package:truco/data/groups_repository.dart';
import 'package:truco/data/tournaments.dart';
import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/game_session.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/table_view.dart';
import 'package:truco/domain/game/truco_game.dart';
import 'package:truco/domain/scorekeeper/team.dart';
import 'package:truco/domain/scorekeeper/match_record.dart';
import 'package:truco/features/game/online_game_controller.dart';
import 'package:truco/features/scorekeeper/scorekeeper_controller.dart';

const _me = 'u-rafa';
const _user = AppUser(id: _me, email: 'rafa@example.com', displayName: 'Rafa');

String get _scene =>
    Uri.base.queryParameters['cena'] ??
    Uri.parse(Uri.base.fragment).queryParameters['cena'] ??
    '';

int get _seed =>
    int.tryParse(Uri.parse(Uri.base.fragment).queryParameters['seed'] ?? '') ??
    1;

class _FakeAuth extends AuthRepository {
  _FakeAuth() : super(null);
  @override
  bool get isAvailable => true;
  @override
  AppUser? get currentUser => _user;
  @override
  Stream<AppUser?> watchUser() => Stream.value(_user);
  @override
  bool get usedFreeRename => true;
}

const _seats = [
  GameSeat(seat: 0, userId: _me, name: 'Rafa'),
  GameSeat(seat: 1, userId: 'u-beto', name: 'Beto'),
  GameSeat(seat: 2, userId: 'u-duda', name: 'Duda'),
  GameSeat(seat: 3, userId: 'u-lu', name: 'Lu'),
];

/// Plays a game (seat 0 accepts everything and plays its first card) until
/// a moment worth showing: an opponent asked truco and Rafa must answer,
/// with a card already on the table and both teams with some tentos.
TableView _tableMoment(int seed) {
  for (var s = seed; s < seed + 4000; s++) {
    final session = GameSession(
      rules: TrucoRules.paulista,
      seed: s,
      firstDealer: 3,
      bots: const [null, AiLevel.hard, AiLevel.hard, AiLevel.hard],
      random: Random(s),
    );
    session.advance();
    for (var step = 0; step < 400; step++) {
      final g = session.game;
      if (g.phase == GamePhase.gameOver) break;
      final v = session.viewFor(0);
      final a = v.scoreOf(Team.a), b = v.scoreOf(Team.b);
      if (v.mustAnswer &&
          v.pending != null &&
          v.currentPlays.isNotEmpty &&
          v.rounds.length == 1 &&
          v.hand.length == 2 &&
          a >= 5 &&
          b >= 5 &&
          a <= 10 &&
          b <= 10 &&
          !(v.speech[2] ?? '').contains('Corre')) {
        return v;
      }
      final legal = g.legalActions(0);
      if (legal.isEmpty) {
        if (session.canShowFor(0)) {
          session.pass(0);
        } else {
          break;
        }
        continue;
      }
      final accept = legal.whereType<Accept>().firstOrNull;
      final play = legal.whereType<PlayCard>().where((p) => !p.covered);
      session.act(0, accept ?? play.firstOrNull ?? legal.first);
    }
  }
  throw StateError('no moment found');
}

class _Watch implements GameRoomWatch {
  _Watch(this._snap);
  final GameRoomSnapshot _snap;
  late final StreamController<GameRoomSnapshot> _out =
      StreamController<GameRoomSnapshot>.broadcast(
        onListen: () =>
            Timer(const Duration(milliseconds: 50), () => _out.add(_snap)),
      );
  @override
  Stream<GameRoomSnapshot> get snapshots => _out.stream;
  @override
  Future<void> refresh() async => _out.add(_snap);
  @override
  Future<void> close() => _out.close();
}

class _FakeRooms implements GameRoomBackend {
  _FakeRooms(this.snapshot);
  final GameRoomSnapshot snapshot;
  @override
  String? get userId => _me;
  @override
  Future<({String roomId, String code})> join(String code) async =>
      (roomId: snapshot.id, code: snapshot.code);
  @override
  GameRoomWatch watch(String roomId) => _Watch(snapshot);
  @override
  Future<Map<String, dynamic>?> history(String roomId) async => null;
  @override
  dynamic noSuchMethod(Invocation invocation) => Future<void>.value();
}

GameRoomSnapshot _room({required bool playing}) => GameRoomSnapshot(
  id: 'room-1',
  code: 'K7PQ',
  hostId: _me,
  status: playing ? GameRoomStatus.playing : GameRoomStatus.lobby,
  rules: TrucoRules.paulista,
  botLevel: AiLevel.hard,
  ranked: true,
  groupId: null,
  bots: const [null, null, null, null],
  wins: (0, 0),
  seats: playing ? _seats : _seats.sublist(0, 3),
  viewVersion: 1,
  frames: playing ? [_tableMoment(_seed)] : const [],
);

// ---- Tournaments ----

Tournament _tournament({
  required String id,
  required String name,
  required TournamentStatus status,
  TournamentFormat format = TournamentFormat.knockout,
  TournamentEntry entry = TournamentEntry.pairs,
  int bestOf = 1,
  int finalBestOf = 3,
  String? group,
  String? champion,
  int maxTeams = 8,
  bool slow = false,
}) => Tournament(
  id: id,
  code: 'T${id.hashCode.abs() % 9000 + 1000}',
  name: name,
  ownerId: _me,
  groupId: group == null ? null : 'g-$group',
  groupName: group,
  format: format,
  entry: entry,
  rules: TrucoRules.paulista.copyWith(slowDays: slow ? 1 : 0),
  roundDays: 2,
  maxTeams: maxTeams,
  bestOf: bestOf,
  finalBestOf: finalBestOf,
  status: status,
  champion: champion,
);

const _teams = [
  TournamentTeam(
    id: 't1',
    playerA: _me,
    nameA: 'Rafa',
    playerB: 'u-duda',
    nameB: 'Duda',
  ),
  TournamentTeam(
    id: 't2',
    playerA: 'a',
    nameA: 'Beto',
    playerB: 'b',
    nameB: 'Lu',
  ),
  TournamentTeam(
    id: 't3',
    playerA: 'c',
    nameA: 'Zé',
    playerB: 'd',
    nameB: 'Nando',
  ),
  TournamentTeam(
    id: 't4',
    playerA: 'e',
    nameA: 'Carla',
    playerB: 'f',
    nameB: 'Gui',
  ),
  TournamentTeam(
    id: 't5',
    playerA: 'g',
    nameA: 'Tião',
    playerB: 'h',
    nameB: 'Mara',
  ),
  TournamentTeam(
    id: 't6',
    playerA: 'i',
    nameA: 'Paulão',
    playerB: 'j',
    nameB: 'Dé',
  ),
  TournamentTeam(
    id: 't7',
    playerA: 'k',
    nameA: 'Jô',
    playerB: 'l',
    nameB: 'Kiko',
  ),
  TournamentTeam(
    id: 't8',
    playerA: 'm',
    nameA: 'Neto',
    playerB: 'n',
    nameB: 'Bel',
  ),
];

TournamentMatch _done(
  String id,
  int round,
  int slot,
  String a,
  String b,
  String winner,
  int sa,
  int sb, {
  int bestOf = 1,
}) => TournamentMatch(
  id: id,
  round: round,
  slot: slot,
  teamA: a,
  teamB: b,
  status: 'done',
  bestOf: bestOf,
  winner: winner,
  scoreA: sa,
  scoreB: sb,
  gamesA: bestOf > 1 ? sa : 0,
  gamesB: bestOf > 1 ? sb : 0,
);

final _cup = TournamentDetail(
  tournament: _tournament(
    id: 'copa',
    name: 'Copa do Sofá',
    status: TournamentStatus.running,
  ),
  teams: _teams,
  matches: [
    _done('m1', 1, 0, 't1', 't2', 't1', 12, 7),
    _done('m2', 1, 1, 't3', 't4', 't4', 9, 12),
    _done('m3', 1, 2, 't5', 't6', 't5', 12, 10),
    _done('m4', 1, 3, 't7', 't8', 't8', 4, 12),
    TournamentMatch(
      id: 'm5',
      round: 2,
      slot: 0,
      teamA: 't1',
      teamB: 't4',
      status: 'playing',
      bestOf: 1,
      roomCode: 'K7PQ',
      roomId: 'room-1',
    ),
    _done('m6', 2, 1, 't5', 't8', 't5', 12, 11),
    TournamentMatch(
      id: 'm7',
      round: 3,
      slot: 0,
      teamA: null,
      teamB: 't5',
      status: 'pending',
      bestOf: 3,
    ),
  ],
);

final _list = (
  mine: [
    _cup.tournament,
    _tournament(
      id: 'firma',
      name: 'Truco da firma',
      status: TournamentStatus.open,
      group: 'Firma',
      entry: TournamentEntry.both,
      format: TournamentFormat.roundRobin,
      slow: true,
    ),
  ],
  open: [
    _tournament(
      id: 'sabado',
      name: 'Torneio de sábado',
      status: TournamentStatus.open,
      format: TournamentFormat.doubleElimination,
      maxTeams: 16,
    ),
    _tournament(
      id: 'bairro',
      name: 'Copa do bairro',
      status: TournamentStatus.open,
      format: TournamentFormat.cup,
      entry: TournamentEntry.solo,
      maxTeams: 16,
      bestOf: 3,
    ),
  ],
);

// ---- Ranking ----

LeaderboardEntry _entry(
  String key,
  List<String> names,
  double elo,
  int games,
  int wins,
  int pf,
  int pa, {
  int sf = 0,
  int sa = 0,
}) => LeaderboardEntry(
  key: key,
  names: names,
  playerIds: [for (final n in names) n == 'Rafa' ? _me : 'id-$n'],
  elo: elo,
  games: games,
  wins: wins,
  losses: games - wins,
  pointsFor: pf,
  pointsAgainst: pa,
  shutoutsFor: sf,
  shutoutsAgainst: sa,
);

List<LeaderboardEntry> _ranking(LeaderboardSubject subject) {
  final pairs = subject != LeaderboardSubject.values.first;
  List<String> n(String a, String b) => pairs ? [a, b] : [a];
  return [
    _entry('1', n('Duda', 'Rafa'), 1612, 48, 33, 540, 402, sf: 3),
    _entry('2', n('Tião', 'Mara'), 1580, 41, 27, 470, 389, sf: 2, sa: 1),
    _entry('3', n('Rafa', 'Beto'), 1544, 37, 22, 420, 371, sf: 1),
    _entry('4', n('Carla', 'Gui'), 1521, 52, 29, 588, 551, sa: 1),
    _entry('5', n('Neto', 'Bel'), 1497, 30, 15, 322, 330),
    _entry('6', n('Beto', 'Lu'), 1476, 45, 21, 476, 503, sa: 2),
    _entry('7', n('Zé', 'Nando'), 1450, 28, 12, 290, 318),
    _entry('8', n('Jô', 'Kiko'), 1431, 33, 13, 331, 380, sa: 1),
    _entry('9', n('Paulão', 'Dé'), 1410, 25, 9, 240, 290),
  ];
}

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final scene = _scene;
  final room = scene == 'sala' || scene == 'mesa'
      ? _room(playing: scene == 'mesa')
      : _room(playing: false);
  final container = ProviderContainer(
    overrides: [
      authRepositoryProvider.overrideWithValue(_FakeAuth()),
      entitlementsProvider.overrideWith(
        (ref) async => const Entitlements(isPremium: true),
      ),
      gameRoomBackendProvider.overrideWithValue(_FakeRooms(room)),
      tournamentUserIdProvider.overrideWithValue(_me),
      tournamentsProvider.overrideWith((ref) async => _list),
      tournamentProvider.overrideWith((ref, id) async => _cup),
      myGroupsProvider.overrideWith((ref) async => const <Group>[]),
      leaderboardProvider.overrideWith((ref, args) async => _ranking(args.$2)),
    ],
  );
  if (scene == 'sala' || scene == 'mesa') {
    await container.read(onlineGameControllerProvider.notifier).join('K7PQ');
  }
  if (scene == 'placar') {
    final sk = container.read(scorekeeperControllerProvider.notifier)
      ..start(
        const MatchSetup(
          teamNames: {Team.a: 'Nós', Team.b: 'Eles'},
          seats: [
            Seat(index: 0, team: Team.a, name: 'Rafa', userId: _me),
            Seat(index: 1, team: Team.b, name: 'Beto'),
            Seat(index: 2, team: Team.a, name: 'Duda'),
            Seat(index: 3, team: Team.b, name: 'Lu'),
          ],
        ),
      );
    for (final (team, n) in [
      (Team.a, 3),
      (Team.b, 1),
      (Team.a, 1),
      (Team.b, 3),
      (Team.a, 3),
      (Team.b, 1),
      (Team.a, 1),
    ]) {
      sk.addPoints(team, n);
    }
  }
  runApp(
    UncontrolledProviderScope(container: container, child: const TrucoApp()),
  );
}
