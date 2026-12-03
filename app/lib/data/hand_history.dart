import 'dart:async';
import 'dart:convert';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../domain/game/ai.dart';
import '../domain/game/game_session.dart';
import '../domain/game/rules.dart';
import '../domain/scorekeeper/team.dart';

/// A hand marked for review, with an optional note ("a IA correu com gato").
class HandMark {
  const HandMark({required this.hand, this.note = ''});

  /// 1 for the first hand of the game.
  final int hand;
  final String note;

  Map<String, Object?> toJson() => {'h': hand, if (note.isNotEmpty) 'n': note};

  static HandMark fromJson(Map<String, Object?> j) =>
      HandMark(hand: (j['h']! as num).toInt(), note: (j['n'] as String?) ?? '');
}

/// A game against the computer as it was played: enough to replay it
/// exactly (the same [GameSession] rebuilt from its log).
class SavedGame {
  const SavedGame({
    required this.id,
    required this.at,
    required this.names,
    required this.rules,
    required this.seed,
    required this.firstDealer,
    required this.bots,
    required this.log,
    this.marks = const [],
    this.me = 0,
  });

  final String id;

  /// Games between computer players only (tournament against the
  /// computer): kept apart, and not listed with the person's games.
  static const botOnlyPrefix = 'aibot-';
  bool get botOnly => id.startsWith(botOnlyPrefix);

  final DateTime at;
  final List<String> names;
  final TrucoRules rules;
  final int seed;
  final int firstDealer;
  final List<AiLevel?> bots;
  final List<Map<String, Object?>> log;
  final List<HandMark> marks;

  /// The seat the person sat in (0 in games against the computer).
  final int me;

  GameSession session([int? entries]) => GameSession(
    rules: rules,
    seed: seed,
    firstDealer: firstDealer,
    bots: bots,
    log: entries == null ? log : log.sublist(0, entries),
  );

  /// Where each hand starts in [log] (index of its first entry), in order.
  List<int> get handStarts => [
    0,
    for (var i = 0; i < log.length; i++)
      if (log[i]['t'] == 'next') i + 1,
  ];

  int get hands => handStarts.length;

  /// Score as (us, them) for the person.
  (int, int) get score {
    final g = session().game;
    final us = me.isEven ? Team.a : Team.b;
    return (g.scores[us]!, g.scores[us.other]!);
  }

  SavedGame copyWith({
    List<Map<String, Object?>>? log,
    List<HandMark>? marks,
  }) => SavedGame(
    id: id,
    at: at,
    names: names,
    rules: rules,
    seed: seed,
    firstDealer: firstDealer,
    bots: bots,
    log: log ?? this.log,
    marks: marks ?? this.marks,
    me: me,
  );

  Map<String, Object?> toJson() => {
    'v': 1,
    'id': id,
    'at': at.toIso8601String(),
    'names': names,
    'rules': rules.toJson(),
    'seed': seed,
    'dealer': firstDealer,
    'bots': [for (final b in bots) b?.name],
    'log': log,
    if (marks.isNotEmpty) 'marks': [for (final m in marks) m.toJson()],
    if (me != 0) 'me': me,
  };

  static SavedGame fromJson(Map<String, Object?> j) => SavedGame(
    id: j['id']! as String,
    at: DateTime.parse(j['at']! as String),
    names: (j['names']! as List).cast<String>(),
    rules: TrucoRules.fromJson((j['rules']! as Map).cast<String, Object?>()),
    seed: (j['seed']! as num).toInt(),
    firstDealer: (j['dealer']! as num).toInt(),
    bots: [
      for (final b in j['bots']! as List)
        b == null ? null : AiLevel.values.byName(b as String),
    ],
    log: [
      for (final e in j['log']! as List) (e as Map).cast<String, Object?>(),
    ],
    marks: [
      for (final m in (j['marks'] as List?) ?? const [])
        HandMark.fromJson((m as Map).cast<String, Object?>()),
    ],
    me: (j['me'] as num?)?.toInt() ?? 0,
  );

  /// Text to paste (one hand marked, or the whole game): the same JSON.
  String export({int? hand}) => jsonEncode({...toJson(), 'hand': ?hand});
}

/// Games against the computer kept on this device: the last [keep] plus
/// every game with a marked hand.
class HandHistoryNotifier extends Notifier<List<SavedGame>> {
  static const _key = 'hand_history.v1';
  static const keep = 30;
  static const botKeep = 60;

  @override
  List<SavedGame> build() {
    _load();
    return const [];
  }

  Future<void> _load() async {
    try {
      final raw = await SharedPreferencesAsync().getString(_key);
      if (raw == null) return;
      final loaded = [
        for (final g in jsonDecode(raw) as List)
          SavedGame.fromJson((g as Map).cast<String, Object?>()),
      ];
      // Anything saved while loading stays on top.
      final ids = state.map((g) => g.id).toSet();
      state = [...state, ...loaded.where((g) => !ids.contains(g.id))];
    } on Object {
      // Unreadable or no storage: start empty.
    }
  }

  /// Adds or updates [game] (newest first).
  void save(SavedGame game) {
    final rest = state.where((g) => g.id != game.id).toList();
    final kept = <SavedGame>[game];
    // The person's games and the computers' ones count apart, so a
    // tournament doesn't push the person's games out.
    var unmarked = 1, bots = 1;
    for (final g in rest) {
      if (g.marks.isNotEmpty) {
        kept.add(g);
      } else if (g.botOnly ? bots++ < botKeep : unmarked++ < keep) {
        kept.add(g);
      }
    }
    state = kept;
    _persist();
  }

  void mark(String id, HandMark mark) {
    final g = state.where((g) => g.id == id).firstOrNull;
    if (g == null) return;
    save(
      g.copyWith(
        marks: [...g.marks.where((m) => m.hand != mark.hand), mark]
          ..sort((a, b) => a.hand.compareTo(b.hand)),
      ),
    );
  }

  void unmark(String id, int hand) {
    final g = state.where((g) => g.id == id).firstOrNull;
    if (g == null) return;
    save(g.copyWith(marks: [...g.marks.where((m) => m.hand != hand)]));
  }

  Timer? _persistTimer;

  /// Written a moment later, so a burst of moves is one write.
  void _persist() {
    _persistTimer?.cancel();
    _persistTimer = Timer(const Duration(seconds: 1), _write);
  }

  Future<void> _write() async {
    try {
      await SharedPreferencesAsync().setString(
        _key,
        jsonEncode([for (final g in state) g.toJson()]),
      );
    } on Object {
      // Not kept on this device.
    }
  }
}

final handHistoryProvider =
    NotifierProvider<HandHistoryNotifier, List<SavedGame>>(
      HandHistoryNotifier.new,
    );
