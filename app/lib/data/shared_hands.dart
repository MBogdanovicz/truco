import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../config/env.dart';
import 'auth_repository.dart';
import 'hand_history.dart';

/// A hand of "Mãos salvas" shared by link: anyone with it can watch it in
/// the replayer, with or without the app or an account.
class SharedHands {
  SharedHands(this._ref);
  final Ref _ref;

  /// Where the links point: this site (or the beta) on the web, the
  /// official site (or its beta) from the app.
  static String get _base {
    if (kIsWeb) {
      final u = Uri.base;
      return '${u.origin}${u.path}';
    }
    return '${Env.webAppUrl}${Env.isBeta ? '/beta/' : '/'}';
  }

  static String linkFor(String id) => '${_base}mao/?id=$id';

  /// Stores [hand] of [game] (only up to the end of that hand) and returns
  /// its link.
  Future<String> share(SavedGame game, int hand) async {
    final client = _ref.read(supabaseClientProvider)!;
    final starts = game.handStarts;
    final end = hand < starts.length ? starts[hand] - 1 : game.log.length;
    final payload = {
      ...game
          .copyWith(
            log: game.log.sublist(0, end),
            marks: [...game.marks.where((m) => m.hand == hand)],
          )
          .toJson(),
      'hand': hand,
    };
    final row = await client
        .from('shared_hands')
        .insert({'payload': payload})
        .select('id')
        .single();
    return linkFor(row['id'] as String);
  }

  /// The shared hand and which one of the game it is.
  Future<({SavedGame game, int hand})?> load(String id) async {
    final client = _ref.read(supabaseClientProvider);
    if (client == null) return null;
    final row = await client
        .from('shared_hands')
        .select('payload')
        .eq('id', id)
        .maybeSingle();
    final payload = (row?['payload'] as Map?)?.cast<String, Object?>();
    if (payload == null) return null;
    return (
      game: SavedGame.fromJson(payload),
      hand: (payload['hand'] as num?)?.toInt() ?? 1,
    );
  }
}

final sharedHandsProvider = Provider<SharedHands>(SharedHands.new);
