import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../data/ads.dart';
import '../../data/ai_tournament_repository.dart';
import '../../data/auth_repository.dart';
import '../../data/game_prefs.dart';
import '../../domain/game/ai.dart';
import '../../domain/game/ai_tournament.dart';
import '../../domain/game/personas.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import '../../ui/theme/app_theme.dart';
import '../history/replay_screen.dart';
import '../tournaments/bracket_view.dart';
import '../tournaments/standings_table.dart';
import 'local_game_controller.dart';

/// "Torneio contra o computador": the person and a partner of their choice
/// against pairs of the computer players, all on this device.
class AiTournamentScreen extends ConsumerStatefulWidget {
  const AiTournamentScreen({super.key});

  @override
  ConsumerState<AiTournamentScreen> createState() => _AiTournamentState();
}

class _AiTournamentState extends ConsumerState<AiTournamentScreen> {
  AiTournamentFormat _format = AiTournamentFormat.knockout;
  int _teams = 4;
  int _bestOf = 1;
  int _finalBestOf = 1;
  bool _shutoutEnds = false;

  bool get _isKnockout =>
      _format == AiTournamentFormat.knockout ||
      _format == AiTournamentFormat.doubleElimination;

  /// "12 × 0 elimina" only in a bracket: in a round robin the table counts
  /// wins, and a series cut short would cost the team that won it.
  bool get _hasSeries =>
      _format != AiTournamentFormat.roundRobin &&
      (_bestOf > 1 || (_format.hasFinal && _finalBestOf > 1));

  static const _series = {
    1: 'Partida única',
    3: 'Melhor de 3',
    5: 'Melhor de 5',
  };

  /// Null: not chosen yet; [_random]: drawn when the tournament starts.
  String? _partner;
  static const _random = '?';
  bool _simulating = false;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _playBots());
  }

  /// The computer-only games of the round are played as soon as the screen
  /// shows them.
  Future<void> _playBots() async {
    final t = ref.read(aiTournamentProvider);
    if (_simulating || t == null || t.botMatchesReady.isEmpty) return;
    setState(() => _simulating = true);
    try {
      await ref
          .read(aiTournamentProvider.notifier)
          .playBotRound(ref.read(preferredRulesProvider));
    } finally {
      if (mounted) setState(() => _simulating = false);
    }
  }

  String _levelLabel(AiLevel l) => l.label.toLowerCase();

  Future<void> _playMine(AiTournament t, int match) async {
    await Ads.beforeGame(ref);
    if (!mounted) return;
    final name = ref
        .read(authRepositoryProvider)
        .currentUser
        ?.displayName
        ?.trim();
    final people = aiMatchPeople(t, match);
    ref
        .read(localGameControllerProvider.notifier)
        .start(
          LocalGameSetup(
            rules: ref.read(preferredRulesProvider),
            partnerLevel: people.partner.level,
            opponentLevel: people.right.level,
            myName: name == null || name.isEmpty ? 'Você' : name,
            drawDealer: true,
            people: people,
            aiTournamentMatch: match,
          ),
        );
    context.go('/jogo/partida');
  }

  Future<void> _abandon() async {
    final ok = await showAppDialog<bool>(
      context,
      title: 'Desistir do torneio?',
      message: 'O torneio em andamento será apagado.',
      actions: const [
        AppDialogAction(label: 'Cancelar', value: false),
        AppDialogAction(label: 'Desistir', value: true, isDestructive: true),
      ],
    );
    if (ok == true) ref.read(aiTournamentProvider.notifier).abandon();
  }

  @override
  Widget build(BuildContext context) {
    final t = ref.watch(aiTournamentProvider);
    ref.listen(aiTournamentProvider, (_, next) {
      if (next != null && next.botMatchesReady.isNotEmpty) _playBots();
    });
    return AppScaffold(
      title: 'Torneio contra o computador',
      children: t == null ? _setup(context) : _bracket(context, t),
    );
  }

  // ------------------------------------------------------------- setup --

  List<Widget> _setup(BuildContext context) {
    final theme = Theme.of(context);
    return [
      Padding(
        padding: const EdgeInsets.fromLTRB(4, 0, 4, 16),
        child: Text(
          'Você e um parceiro à sua escolha contra duplas formadas pelos '
          'outros jogadores do computador. Tudo neste aparelho, sem precisar '
          'de internet.',
          style: theme.textTheme.bodyMedium,
        ),
      ),
      AppSection(
        header: 'Formato',
        footer: _format.blurb,
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: AppSegmented<AiTournamentFormat>(
              segments: const {
                AiTournamentFormat.knockout: 'Mata-mata',
                AiTournamentFormat.cup: 'Copa',
                AiTournamentFormat.roundRobin: 'Pontos corridos',
              },
              value: _format == AiTournamentFormat.doubleElimination
                  ? AiTournamentFormat.knockout
                  : _format,
              onChanged: (f) => setState(() => _format = f),
            ),
          ),
          if (_isKnockout)
            AppTile(
              title: 'Repescagem',
              subtitle: 'Quem perde uma vez ainda tem chance.',
              trailing: AppSwitch(
                value: _format == AiTournamentFormat.doubleElimination,
                onChanged: (v) => setState(
                  () => _format = v
                      ? AiTournamentFormat.doubleElimination
                      : AiTournamentFormat.knockout,
                ),
              ),
            ),
          const AppTile(title: 'Cada jogo'),
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
            child: AppSegmented<int>(
              segments: _series,
              value: _bestOf,
              onChanged: (v) => setState(() {
                if (_finalBestOf == _bestOf) _finalBestOf = v;
                _bestOf = v;
              }),
            ),
          ),
          if (_format.hasFinal) ...[
            const AppTile(title: 'A final'),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
              child: AppSegmented<int>(
                segments: _series,
                value: _finalBestOf,
                onChanged: (v) => setState(() => _finalBestOf = v),
              ),
            ),
          ],
          if (_hasSeries)
            AppTile(
              title: '12 × 0 elimina',
              subtitle: _format == AiTournamentFormat.cup
                  ? 'Só no mata-mata: numa série, quem ganha um jogo de '
                        '12 × 0 leva a série na hora.'
                  : 'Numa série, quem ganha um jogo de 12 × 0 leva a '
                        'série na hora.',
              trailing: AppSwitch(
                value: _shutoutEnds,
                onChanged: (v) => setState(() => _shutoutEnds = v),
              ),
            ),
        ],
      ),
      if (AiTournament.maxTeams >= 8)
        AppSection(
          header: 'Duplas',
          footer: switch (_format) {
            AiTournamentFormat.knockout =>
              _teams == 4
                  ? 'Semifinal e final.'
                  : 'Quartas, semifinal e final.',
            AiTournamentFormat.doubleElimination =>
              'Chave principal, repescagem e a grande final.',
            AiTournamentFormat.roundRobin =>
              'Você enfrenta todas as outras: ${_teams - 1} confrontos.',
            AiTournamentFormat.cup =>
              _teams == 4
                  ? 'Um grupo de 4; os dois primeiros fazem a final.'
                  : 'Dois grupos de 4, semifinal e final.',
          },
          children: [
            Padding(
              padding: const EdgeInsets.all(12),
              child: AppSegmented<int>(
                segments: const {4: '4 duplas', 8: '8 duplas'},
                value: _teams,
                onChanged: (t) => setState(() => _teams = t),
              ),
            ),
          ],
        ),
      AppSection(
        header: 'Seu parceiro',
        footer: 'Os outros formam as duplas adversárias, sorteadas.',
        children: [
          AppTile(
            key: const ValueKey('partner-random'),
            title: 'Sorteado',
            subtitle: 'O app escolhe um dos jogadores para você.',
            leading: Icon(
              _partner == _random
                  ? Icons.radio_button_checked
                  : Icons.radio_button_off,
              color: _partner == _random ? AppColors.felt : null,
            ),
            onTap: () => setState(() => _partner = _random),
          ),
          AppTile(
            key: const ValueKey('partner-pick'),
            title: 'Selecionar parceiro',
            subtitle: _partner == null || _partner == _random
                ? 'Escolha quem joga com você.'
                : _partnerLine(_partner!),
            leading: Icon(
              _partner != null && _partner != _random
                  ? Icons.radio_button_checked
                  : Icons.radio_button_off,
              color: _partner != null && _partner != _random
                  ? AppColors.felt
                  : null,
            ),
            trailing: const Icon(Icons.chevron_right),
            onTap: _pickPartner,
          ),
        ],
      ),
      AppButton(
        label: 'Começar torneio',
        onPressed: _partner == null
            ? null
            : () => ref
                  .read(aiTournamentProvider.notifier)
                  .start(
                    _format,
                    _partner == _random
                        ? (personas.toList()..shuffle()).first.name
                        : _partner!,
                    teams: _teams,
                    bestOf: _bestOf,
                    finalBestOf: _format.hasFinal ? _finalBestOf : _bestOf,
                    shutoutEnds: _hasSeries && _shutoutEnds,
                    randomPartner: _partner == _random,
                  ),
      ),
      const SizedBox(height: 24),
    ];
  }

  String _partnerLine(String name) {
    final p = personas.where((x) => x.name == name).firstOrNull;
    return p == null ? name : '$name · ${_levelLabel(p.level)}';
  }

  Future<void> _pickPartner() async {
    final name = await Navigator.of(context).push<String>(
      MaterialPageRoute(
        builder: (context) => AppScaffold(
          title: 'Seu parceiro',
          children: [
            AppSection(
              footer: 'Os outros formam as duplas adversárias, sorteadas.',
              children: [
                for (final p in personas)
                  AppTile(
                    key: ValueKey('partner-${p.name}'),
                    title: p.name,
                    subtitle: '${_levelLabel(p.level)} · ${p.blurb}',
                    leading: Icon(
                      _partner == p.name
                          ? Icons.radio_button_checked
                          : Icons.radio_button_off,
                      color: _partner == p.name ? AppColors.felt : null,
                    ),
                    onTap: () => Navigator.of(context).pop(p.name),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
    if (name != null && mounted) setState(() => _partner = name);
  }

  // ----------------------------------------------------------- bracket --

  StandingsLine _line(AiTournament t, AiStanding s) => (
    name: _teamName(t, s.team),
    played: s.played,
    wins: s.wins,
    games: s.games,
    balance: s.balance,
    isMe: s.team == 0,
  );

  String _teamName(AiTournament t, int? i) => i == null
      ? 'A definir'
      : i == 0
      ? t.teams[0].name(me: 'Você')
      : t.teams[i].name();

  String _roundLabel(AiTournament t, AiMatch m) {
    if (t.format == AiTournamentFormat.roundRobin) return 'Rodada ${m.round}';
    switch (m.bracket) {
      case AiBracket.groups:
        return 'Fase de grupos, rodada ${m.round}';
      case AiBracket.finals:
        return m.round == 200 ? 'Grande final' : 'Grande final (revanche)';
      case AiBracket.losers:
        return 'Repescagem, rodada ${m.round - 100}';
      case AiBracket.main:
        final last = t.matches
            .where((x) => x.bracket == AiBracket.main)
            .map((x) => x.round)
            .reduce(max);
        final prefix = t.format == AiTournamentFormat.doubleElimination
            ? 'Chave principal: '
            : '';
        if (m.round == last) {
          return t.format == AiTournamentFormat.doubleElimination
              ? '${prefix}final'
              : 'Final';
        }
        if (m.round == last - 1) return '${prefix}semifinal';
        return '${prefix}quartas de final';
    }
  }

  /// Series in play order, grouped by round (and bracket).
  List<List<int>> _groups(AiTournament t) {
    final order = [for (var i = 0; i < t.matches.length; i++) i]
      ..sort((x, y) => t.matches[x].round.compareTo(t.matches[y].round));
    final groups = <List<int>>[];
    for (final i in order) {
      if (t.matches[i].skipped) continue;
      if (groups.isNotEmpty &&
          t.matches[groups.last.first].round == t.matches[i].round) {
        groups.last.add(i);
      } else {
        groups.add([i]);
      }
    }
    return groups;
  }

  Widget _matchTile(AiTournament t, AiMatch m, ThemeData theme) {
    final lastGame = m.games.isEmpty ? null : m.games.last.gameId;
    return AppTile(
      title: '${_teamName(t, m.a)} × ${_teamName(t, m.b)}',
      subtitle: [
        if (m.bestOf > 1) aiBestOfLabel(m.bestOf),
        if (m.games.isNotEmpty) m.scoreLine,
        if (!m.played) m.mine ? 'Sua vez' : 'Ainda não jogada',
        if (lastGame != null) 'toque para rever',
      ].join(' · '),
      leading: Icon(
        m.mine ? Icons.person : Icons.smart_toy_outlined,
        color: m.played && m.winner == 0 ? AppColors.felt : theme.disabledColor,
      ),
      onTap: lastGame == null ? null : () => _watch(lastGame),
    );
  }

  /// A match as a card of the bracket: the series won, or the tentos of a
  /// single game.
  BracketCardInfo _cardInfo(AiTournament t, int i) {
    final m = t.matches[i];
    final next = t.myNextMatch == i;
    final lastGame = m.games.isEmpty ? null : m.games.last.gameId;
    String? score(bool top) {
      if (m.games.isEmpty) return null;
      if (m.bestOf > 1) return '${top ? m.winsA : m.winsB}';
      if (!m.played) return null;
      final g = m.games.single;
      return '${top ? g.a : g.b}';
    }

    return BracketCardInfo(
      top: _teamName(t, m.a),
      bottom: _teamName(t, m.b),
      topScore: score(true),
      bottomScore: score(false),
      topWon: m.played && m.a != null && m.winner == m.a,
      bottomWon: m.played && m.b != null && m.winner == m.b,
      note: m.bestOf > 1 ? aiBestOfLabel(m.bestOf) : null,
      mine: m.mine,
      action: next ? (m.games.isEmpty ? 'Jogar' : 'Próximo jogo') : null,
      onTap: next
          ? () => _playMine(t, i)
          : lastGame == null
          ? null
          : () => _watch(lastGame),
    );
  }

  /// The rounds of the matches that pass [where], as columns side by side.
  List<BracketColumn<int>> _columns(
    AiTournament t,
    bool Function(AiMatch m) where,
    String Function(AiMatch m) title,
  ) {
    final rounds = <int, List<int>>{};
    for (var i = 0; i < t.matches.length; i++) {
      final m = t.matches[i];
      if (where(m)) (rounds[m.round] ??= []).add(i);
    }
    return [
      for (final r in rounds.keys.toList()..sort())
        if (rounds[r]!.any((i) => !t.matches[i].skipped))
          BracketColumn(title(t.matches[rounds[r]!.first]), rounds[r]!),
    ];
  }

  Widget _bracketSection(
    AiTournament t,
    String? header,
    List<BracketColumn<int>> columns, {
    String? footer,
  }) => AppSection(
    header: header,
    footer: footer,
    children: [
      BracketView<int>(columns: columns, info: (i) => _cardInfo(t, i)),
    ],
  );

  /// The column title inside its bracket: "Semifinal", "Rodada 2"…
  String _columnTitle(AiTournament t, AiMatch m) {
    switch (m.bracket) {
      case AiBracket.finals:
        return m.round == 200 ? 'Grande final' : 'Finalíssima';
      case AiBracket.losers:
        return 'Rodada ${m.round - 100}';
      case AiBracket.groups:
        return 'Rodada ${m.round}';
      case AiBracket.main:
        final last = t.matches
            .where((x) => x.bracket == AiBracket.main && x.group == null)
            .map((x) => x.round)
            .reduce(max);
        if (m.round == last) return 'Final';
        if (m.round == last - 1) return 'Semifinal';
        if (m.round == last - 2) return 'Quartas de final';
        return 'Oitavas de final';
    }
  }

  List<Widget> _brackets(AiTournament t) {
    String title(AiMatch m) => _columnTitle(t, m);
    const swipe =
        'Arraste para o lado para ver as próximas rodadas. Toque numa '
        'partida jogada para rever.';
    switch (t.format) {
      case AiTournamentFormat.roundRobin:
        return const [];
      case AiTournamentFormat.knockout:
        return [
          _bracketSection(
            t,
            'Chave',
            _columns(t, (_) => true, title),
            footer: swipe,
          ),
        ];
      case AiTournamentFormat.cup:
        return [
          _bracketSection(
            t,
            'Mata-mata',
            _columns(t, (m) => m.group == null, title),
            footer: swipe,
          ),
        ];
      case AiTournamentFormat.doubleElimination:
        return [
          _bracketSection(
            t,
            'Chave principal',
            _columns(t, (m) => m.bracket == AiBracket.main, title),
            footer: 'Quem perde aqui cai para a repescagem.',
          ),
          _bracketSection(
            t,
            'Repescagem',
            _columns(t, (m) => m.bracket == AiBracket.losers, title),
            footer: 'Quem perde na repescagem está fora.',
          ),
          _bracketSection(
            t,
            'Final',
            _columns(t, (m) => m.bracket == AiBracket.finals, title),
            footer:
                'O campeão da chave principal enfrenta o da repescagem. Se '
                'o da repescagem ganhar, tem a finalíssima.',
          ),
        ];
    }
  }

  void _watch(String gameId) => Navigator.of(
    context,
  ).push(MaterialPageRoute<void>(builder: (_) => ReplayScreen(gameId: gameId)));

  List<Widget> _bracket(BuildContext context, AiTournament t) {
    final theme = Theme.of(context);
    final mine = t.myNextMatch;
    final champion = t.champion;
    return [
      if (champion != null)
        AppSection(
          children: [
            AppTile(
              leading: const Icon(Icons.emoji_events, color: AppColors.gold),
              title: champion == 0
                  ? 'Campeões! Você e ${t.teams[0].players.single}'
                  : 'Campeões: ${_teamName(t, champion)}',
              subtitle: champion == 0
                  ? 'Vocês ganharam o torneio.'
                  : 'Não foi dessa vez.',
            ),
          ],
        )
      else if (t.eliminated)
        const AppSection(
          children: [
            AppTile(
              leading: Icon(Icons.sentiment_dissatisfied),
              title: 'Vocês foram eliminados',
              subtitle: 'O torneio segue até o fim entre os outros.',
            ),
          ],
        ),
      if (champion != null)
        Padding(
          padding: const EdgeInsets.only(bottom: 16),
          child: AppButton(
            label: 'Novo torneio',
            onPressed: () => ref.read(aiTournamentProvider.notifier).abandon(),
          ),
        ),
      if (mine != null)
        Padding(
          padding: const EdgeInsets.only(bottom: 16),
          child: AppButton(
            label:
                '${t.matches[mine].games.isEmpty ? 'Jogar' : 'Próximo jogo'}: '
                '${_teamName(t, 0)} contra '
                '${_teamName(t, t.matches[mine].a == 0 ? t.matches[mine].b : t.matches[mine].a)}'
                '${t.matches[mine].bestOf > 1 ? ' (${aiBestOfLabel(t.matches[mine].bestOf).toLowerCase()}, vocês ${t.matches[mine].a == 0 ? t.matches[mine].winsA : t.matches[mine].winsB} × ${t.matches[mine].a == 0 ? t.matches[mine].winsB : t.matches[mine].winsA})' : ''}',
            onPressed: () => _playMine(t, mine),
          ),
        ),
      if (_simulating)
        const Padding(
          padding: EdgeInsets.only(bottom: 16),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              SizedBox(width: 18, height: 18, child: AppProgress()),
              SizedBox(width: 10),
              Flexible(child: Text('Jogando as outras partidas…')),
            ],
          ),
        ),
      if (t.format == AiTournamentFormat.cup)
        for (var g = 0; g < t.groupCount; g++)
          StandingsTable(
            header: aiGroupName(g),
            footer: g == t.groupCount - 1
                ? 'Em dourado, quem segue para o mata-mata: os dois primeiros '
                      'de cada grupo. ${standingsLegend(series: t.matches.first.bestOf > 1)}'
                : null,
            qualify: 2,
            series: t.matches.first.bestOf > 1,
            lines: [for (final s in t.groupStandings(g)) _line(t, s)],
          ),
      if (t.format == AiTournamentFormat.roundRobin)
        StandingsTable(
          header: 'Classificação',
          footer: standingsLegend(series: t.matches.first.bestOf > 1),
          medals: true,
          series: t.matches.first.bestOf > 1,
          lines: [for (final s in t.standings) _line(t, s)],
        ),
      ..._brackets(t),
      // Rounds of a table (pontos corridos, a copa's groups) stay a list.
      for (final group in _groups(t))
        if (t.matches[group.first].group != null ||
            t.format == AiTournamentFormat.roundRobin)
          AppSection(
            header: _roundLabel(t, t.matches[group.first]),
            children: [
              for (final i in group)
                if (!t.matches[i].skipped) _matchTile(t, t.matches[i], theme),
            ],
          ),
      if (champion == null)
        AppTextButton(label: 'Desistir do torneio', onPressed: _abandon),
      const SizedBox(height: 24),
    ];
  }
}
