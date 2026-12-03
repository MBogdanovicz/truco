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
              segments: {for (final f in AiTournamentFormat.values) f: f.label},
              value: _format,
              onChanged: (f) => setState(() => _format = f),
            ),
          ),
        ],
      ),
      if (AiTournament.maxTeams >= 8)
        AppSection(
          header: 'Duplas',
          footer: _format == AiTournamentFormat.knockout
              ? (_teams == 4
                    ? 'Semifinal e final: até 2 jogos seus.'
                    : 'Quartas, semifinal e final: até 3 jogos seus.')
              : 'Você joga contra todas as outras: ${_teams - 1} jogos.',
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
              onTap: () => setState(() => _partner = p.name),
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
                  ),
      ),
      const SizedBox(height: 24),
    ];
  }

  // ----------------------------------------------------------- bracket --

  String _teamName(AiTournament t, int? i) => i == null
      ? 'A definir'
      : i == 0
      ? t.teams[0].name(me: 'Você')
      : t.teams[i].name();

  String _roundLabel(AiTournament t, int r) {
    if (t.format == AiTournamentFormat.roundRobin) return 'Rodada $r';
    if (r == t.rounds) return 'Final';
    if (r == t.rounds - 1) return 'Semifinal';
    return 'Quartas de final';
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
      if (mine != null)
        Padding(
          padding: const EdgeInsets.only(bottom: 16),
          child: AppButton(
            label:
                'Jogar: ${_teamName(t, 0)} contra '
                '${_teamName(t, t.matches[mine].a == 0 ? t.matches[mine].b : t.matches[mine].a)}',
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
      if (t.format == AiTournamentFormat.roundRobin)
        AppSection(
          header: 'Classificação',
          footer: 'Vitórias, depois saldo de tentos.',
          children: [
            for (final (i, s) in t.standings.indexed)
              AppTile(
                title: '${i + 1}º ${_teamName(t, s.team)}',
                subtitle:
                    '${s.wins} ${s.wins == 1 ? 'vitória' : 'vitórias'} em '
                    '${s.played} · saldo ${s.balance >= 0 ? '+' : ''}${s.balance}',
              ),
          ],
        ),
      for (var r = 1; r <= t.rounds; r++)
        AppSection(
          header: _roundLabel(t, r),
          children: [
            for (final m in t.matches.where((m) => m.round == r))
              AppTile(
                title: '${_teamName(t, m.a)} × ${_teamName(t, m.b)}',
                subtitle: m.played
                    ? '${m.scoreA} × ${m.scoreB}'
                          '${m.gameId == null ? '' : ' · toque para rever'}'
                    : m.mine
                    ? 'Sua partida'
                    : 'Ainda não jogada',
                leading: Icon(
                  m.mine ? Icons.person : Icons.smart_toy_outlined,
                  color: m.played && m.winner == 0
                      ? AppColors.felt
                      : theme.disabledColor,
                ),
                onTap: m.gameId == null ? null : () => _watch(m.gameId!),
              ),
          ],
        ),
      if (champion != null)
        AppButton(
          label: 'Novo torneio',
          onPressed: () => ref.read(aiTournamentProvider.notifier).abandon(),
        )
      else
        AppTextButton(label: 'Desistir do torneio', onPressed: _abandon),
      const SizedBox(height: 24),
    ];
  }
}
