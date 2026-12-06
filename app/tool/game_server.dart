// The game engine for the server (Supabase Edge Function "game").
//
// Compiled to JavaScript by tool/build_game_server.sh into
// supabase/functions/game/engine.js; it sets globalThis.trucoEngine, a
// function that takes and returns JSON text:
//
//   in:  {rules, seed, firstDealer, bots: [level|null x4], log,
//         drawDealer?: true,               // new game: draw for the dealer
//                                          // (later calls see it in the log)
//         act?: {seat, action}             // action: {t, c?, x?, i?};
//                                          // t "show"/"ready" after a hand,
//                                          // "pick" {i} in the dealer draw
//         timeout?: true,                  // the computer moves for the
//                                          // person the game waits for (or
//                                          // the time to show cards ends)
//         missLimit?: n,                   // with timeout: n moves missed
//                                          // in a row give the game up
//         forfeit?: seat}                  // seat's team gives up (W.O.)
//   out: {log, frames: {"<seat>": [TableView json]}, phase, winner?,
//         scores: [a, b], hands: [{w?, p}],
//         dealer: seat                     // who dealt the current hand
//         feats?: {"<seat>": [achievement id]}   // when the game is over
//         forfeit?: "a"|"b"                // the team that gave up
//         reveal?: true                    // waiting a moment for people
//                                          // to show their cards
//         opine?: true                     // a computer waits for its
//                                          // partner's opinion on a raise
//         draw?: true                      // waiting for people to draw a
//                                          // card for the first dealer
//         error?}
//
// Without "act" the computer plays until a person must act (game start).
import 'dart:convert';
import 'dart:js_interop';

import 'package:truco/domain/game/ai.dart';
import 'package:truco/domain/game/game_feats.dart';
import 'package:truco/domain/game/game_session.dart';
import 'package:truco/domain/game/rules.dart';
import 'package:truco/domain/game/truco_game.dart';
import 'package:truco/domain/scorekeeper/team.dart';

@JS('globalThis.trucoEngine')
external set trucoEngine(JSFunction f);

String run(String input) {
  final j = (jsonDecode(input) as Map).cast<String, Object?>();
  final session = GameSession(
    rules: TrucoRules.fromJson((j['rules']! as Map).cast<String, Object?>()),
    seed: j['seed']! as int,
    firstDealer: j['firstDealer']! as int,
    drawDealer: j['drawDealer'] == true,
    bots: [
      for (final b in j['bots']! as List)
        b == null ? null : AiLevel.values.byName(b as String),
    ],
    log: [
      for (final e in (j['log'] as List?) ?? const [])
        (e as Map).cast<String, Object?>(),
    ],
  );
  Map<int, List<Object?>> frames;
  String? error;
  final act = (j['act'] as Map?)?.cast<String, Object?>();
  try {
    final f = j['forfeit'] is int
        ? session.forfeit(j['forfeit']! as int)
        : j['timeout'] == true
        ? session.timeout(missLimit: j['missLimit'] as int?)
        : act == null
        ? session.advance()
        : session.actJson(
            act['seat']! as int,
            (act['action']! as Map).cast<String, Object?>(),
          );
    frames = {
      for (final e in f.entries) e.key: [for (final v in e.value) v.toJson()],
    };
  } on GameRuleError catch (e) {
    error = e.message;
    frames = const {};
  } on Object catch (e) {
    // A malformed action from the app (e.g. an unknown card).
    error = '$e';
    frames = const {};
  }
  final g = session.game;
  return jsonEncode({
    'log': session.log,
    'frames': {for (final e in frames.entries) '${e.key}': e.value},
    'phase': g.phase.name,
    if (g.winner != null) 'winner': g.winner!.name,
    'scores': [g.scores[Team.a], g.scores[Team.b]],
    'dealer': g.dealer,
    'waitingFor': ?session.waitingFor,
    if (session.revealing) 'reveal': true,
    if (session.opining) 'opine': true,
    if (session.drawing) 'draw': true,
    'hands': [
      for (final e in g.events.whereType<HandEnded>())
        {if (e.winner != null) 'w': e.winner!.name, 'p': e.points},
    ],
    if (g.phase == GamePhase.gameOver)
      'feats': {
        for (final e in gameFeats(g.events, g.rules).entries)
          if (e.value.isNotEmpty) '${e.key}': e.value.toList(),
      },
    if (g.forfeited != null) 'forfeit': g.forfeited!.name,
    'error': ?error,
  });
}

void main() {
  trucoEngine = ((JSString s) => run(s.toDart).toJS).toJS;
}
