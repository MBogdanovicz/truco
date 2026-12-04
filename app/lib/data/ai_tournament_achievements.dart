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

  @override
  AiTitles build() {
    _load();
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
    } on Object {
      // Nothing saved, or unreadable.
    }
  }

  /// The person won [t]: counts it (once) and unlocks what it earned.
  Future<void> won(AiTournament t) async {
    if (t.champion != 0 || state.counted.contains(t.id)) return;
    state = state.plus(t);
    _earned = {
      ..._earned,
      for (final a in {...aiChampionFeats(t), ...state.feats}) a.id,
    };
    try {
      await SharedPreferencesAsync().setString(
        _key,
        jsonEncode({...state.toJson(), 'e': _earned.toList()}),
      );
    } on Object {
      // Not remembered on this device.
    }
    await _send();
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
