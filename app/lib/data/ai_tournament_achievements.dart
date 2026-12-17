import 'dart:convert';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../domain/achievements.dart';
import '../domain/game/ai_tournament.dart';
import '../domain/game/ai_tournament_feats.dart';
import 'achievements_repository.dart';
import 'auth_repository.dart';

/// Titles against the computer on this device, and the achievements they
/// earned (sent to the server with an account, like the Treinamento
/// exams: the games are played on the device, so the app reports them).
class AiTitlesNotifier extends Notifier<AiTitles> {
  static const _key = 'ai_tournament.titles.v1';
  var _earned = <String>{};
  Future<void>? _loaded;

  @override
  AiTitles build() {
    _loaded = _load();
    return const AiTitles();
  }

  Future<void> _load() async {
    try {
      final raw = await SharedPreferencesAsync().getString(_key);
      if (raw == null) return;
      final j = (jsonDecode(raw) as Map).cast<String, Object?>();
      final saved = AiTitles.fromJson(j);
      _earned = {..._earned, ...((j['e'] as List?) ?? const []).cast<String>()};
      state = AiTitles(
        counted: {...saved.counted, ...state.counted},
        formats: {...saved.formats, ...state.formats},
        partners: {...saved.partners, ...state.partners},
      );
      // Titles saved before an achievement existed (or was fixed) still
      // count for it.
      final missing = {for (final a in state.feats) a.id}.difference(_earned);
      if (missing.isNotEmpty) {
        _earned = {..._earned, ...missing};
        await _store();
        await _send();
      }
    } on Object {
      // Nothing saved, or unreadable.
    }
  }

  /// The person won [t]: counts it (once) and unlocks what it earned.
  Future<void> won(AiTournament t) async {
    // The titles saved on the device first: saving before they are read
    // would replace them with this one alone.
    await _loaded;
    if (t.champion != 0 || state.counted.contains(t.id)) return;
    state = state.plus(t);
    _earned = {
      ..._earned,
      for (final a in {...aiChampionFeats(t), ...state.feats}) a.id,
    };
    await _store();
    await _send();
  }

  Future<void> _store() async {
    try {
      await SharedPreferencesAsync().setString(
        _key,
        jsonEncode({...state.toJson(), 'e': _earned.toList()}),
      );
    } on Object {
      // Not remembered on this device.
    }
  }

  /// Every achievement earned on this device (some may have been offline).
  Future<void> _send() async {
    final client = ref.read(supabaseClientProvider);
    final user = ref.read(authRepositoryProvider).currentUser;
    if (client == null || user == null || user.isGuest) return;
    try {
      for (final id in _earned) {
        if (Achievement.byId(id) == null) continue;
        await client.rpc(
          'unlock_cpu_achievement',
          params: {'p_achievement': id},
        );
      }
      ref.invalidate(unlockedAchievementsProvider);
    } on Object {
      // Offline or not migrated yet: kept on the device for the next title.
    }
  }
}

final aiTitlesProvider = NotifierProvider<AiTitlesNotifier, AiTitles>(
  AiTitlesNotifier.new,
);
