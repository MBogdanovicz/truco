import 'dart:convert';
import 'dart:math';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../domain/game/ai_tournament.dart';
import '../domain/game/game_session.dart';
import '../domain/game/personas.dart';
import '../domain/game/rules.dart';
import '../domain/scorekeeper/team.dart';
import 'ai_tournament_achievements.dart';
import 'hand_history.dart';

/// Plays a whole game between two pairs of computer players and returns
/// the saved game (for "Mãos salvas") with its score.
({int scoreA, int scoreB, SavedGame game}) simulateAiMatch(
  AiTeam a,
  AiTeam b,
  TrucoRules rules,
  Random random,
) {
  final seats = [
    personaNamed(a.players[0])!,
    personaNamed(b.players[0])!,
    personaNamed(a.players[1])!,
    personaNamed(b.players[1])!,
  ];
  final session = GameSession(
    rules: rules,
    seed: random.nextInt(1 << 31),
    firstDealer: random.nextInt(4),
    bots: [for (final p in seats) p.level],
    styles: [for (final p in seats) p.style],
    random: random,
  );
  session.advance();
  final scores = session.game.scores;
  return (
    scoreA: scores[Team.a]!,
    scoreB: scores[Team.b]!,
    game: SavedGame(
      id: '${SavedGame.botOnlyPrefix}${DateTime.now().microsecondsSinceEpoch}',
      at: DateTime.now(),
      names: [for (final p in seats) p.name],
      rules: rules,
      seed: session.seed,
      firstDealer: session.firstDealer,
      bots: session.bots,
      log: [...session.log],
    ),
  );
}

/// The tournament against the computer in progress (one at a time), kept on
/// this device.
class AiTournamentNotifier extends Notifier<AiTournament?> {
  static const _key = 'ai_tournament.v1';
  final _random = Random();

  @override
  AiTournament? build() {
    _load();
    return null;
  }

  Future<void> _load() async {
    try {
      final raw = await SharedPreferencesAsync().getString(_key);
      if (raw == null || state != null) return;
      state = AiTournament.fromJson(
        (jsonDecode(raw) as Map).cast<String, Object?>(),
      );
      // Saved by an older version: nothing to continue.
      if (state == null) await SharedPreferencesAsync().remove(_key);
    } on Object {
      // Nothing saved, or unreadable.
    }
  }

  Future<void> _save() async {
    final won = state;
    if (won != null && won.champion == 0) {
      await ref.read(aiTitlesProvider.notifier).won(won);
    }
    try {
      final t = state;
      if (t == null) {
        await SharedPreferencesAsync().remove(_key);
      } else {
        await SharedPreferencesAsync().setString(_key, jsonEncode(t.toJson()));
      }
    } on Object {
      // Not kept on this device.
    }
  }

  void start(
    AiTournamentFormat format,
    String partner, {
    int? teams,
    int bestOf = 1,
    int finalBestOf = 1,
    bool shutoutEnds = false,
    bool randomPartner = false,
  }) {
    state = AiTournament.create(
      id: DateTime.now().microsecondsSinceEpoch.toString(),
      format: format,
      partner: partner,
      random: _random,
      teamCount: teams,
      bestOf: bestOf,
      finalBestOf: finalBestOf,
      shutoutEnds: shutoutEnds,
      randomPartner: randomPartner,
    );
    _save();
  }

  void abandon() {
    state = null;
    _save();
  }

  /// One of the person's games ended: [ours] for their team. A series
  /// goes on until someone wins enough games.
  void recordMine(int match, int ours, int theirs, {String? gameId}) {
    final t = state;
    if (t == null || match >= t.matches.length) return;
    final m = t.matches[match];
    if (!m.mine || m.played) return;
    final (sa, sb) = m.a == 0 ? (ours, theirs) : (theirs, ours);
    state = t.record(match, sa, sb, gameId: gameId);
    _save();
  }

  /// Plays every computer-only game of the current round, one by one
  /// (a frame between them, so the screen keeps moving).
  Future<void> playBotRound(TrucoRules rules) async {
    while (true) {
      final t = state;
      if (t == null) return;
      final ready = t.botMatchesReady;
      if (ready.isEmpty) return;
      final i = ready.first;
      final m = t.matches[i];
      await Future<void>.delayed(const Duration(milliseconds: 50));
      final r = simulateAiMatch(t.teams[m.a!], t.teams[m.b!], rules, _random);
      ref.read(handHistoryProvider.notifier).save(r.game);
      state = state!.record(i, r.scoreA, r.scoreB, gameId: r.game.id);
      await _save();
    }
  }
}

final aiTournamentProvider =
    NotifierProvider<AiTournamentNotifier, AiTournament?>(
      AiTournamentNotifier.new,
    );

/// Levels of the people at the person's table in [match]: partner, and the
/// opponents on the right and left.
({Persona partner, Persona right, Persona left}) aiMatchPeople(
  AiTournament t,
  int match,
) {
  final m = t.matches[match];
  final other = t.teams[m.a == 0 ? m.b! : m.a!];
  return (
    partner: personaNamed(t.teams[0].players.single)!,
    right: personaNamed(other.players[0])!,
    left: personaNamed(other.players[1])!,
  );
}
