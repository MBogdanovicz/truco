import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../config/env.dart';
import '../../data/auth_repository.dart';
import '../../data/play_games.dart';
import '../../data/push.dart';
import '../../data/entitlements.dart';
import '../../data/last_room_repository.dart';
import '../../data/slow_games.dart';
import '../game/game_table.dart' show timeLeftLabel;
import '../../ui/adaptive/adaptive_widgets.dart';
import '../../ui/android_download_card.dart';
import '../../ui/pwa_install_tile.dart';
import '../premium/premium_screen.dart';
import '../../ui/theme/app_theme.dart';
import '../game/local_game_controller.dart';
import '../game/online_game_controller.dart';
import '../scorekeeper/online_room_controller.dart';
import '../scorekeeper/scorekeeper_controller.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final auth = ref.watch(authRepositoryProvider);
    final user = ref.watch(currentUserProvider).value ?? auth.currentUser;
    final ongoing = ref.watch(scorekeeperControllerProvider);
    final room = ref.watch(onlineRoomControllerProvider);
    final game = ref.watch(localGameControllerProvider);
    final gameRoom = ref.watch(onlineGameControllerProvider);
    final lastGameRoom = ref.watch(lastGameRoomCodeProvider).value;
    final slowGames = ref.watch(slowGamesProvider).value ?? const [];
    // Leaving or entering a room may change whose turn it is.
    ref.listen(
      onlineGameControllerProvider.select((s) => s?.code),
      (_, _) => ref.invalidate(slowGamesProvider),
    );
    // Mirrors achievements to Google Play Games (Android only).
    ref.watch(playGamesSyncProvider);
    // Keeps this device's push token for "intimar".
    ref.watch(pushSyncProvider);
    final lastRoom = ref.watch(lastRoomCodeProvider).value;
    final hasAccount = user != null && !user.isGuest;
    final premium = ref.watch(entitlementsProvider).value?.isPremium ?? false;
    final theme = Theme.of(context);

    final menu = <_MenuItem>[
      if (gameRoom != null)
        _MenuItem(
          icon: AppIcon.cards,
          color: AppColors.red,
          title: 'Voltar para a sala de jogo',
          subtitle: 'Sala ${gameRoom.code}',
          onTap: () => context.go('/jogo/sala'),
        )
      // A slow game has its own item below.
      else if (lastGameRoom != null &&
          user != null &&
          !slowGames.any((g) => g.code == lastGameRoom))
        _MenuItem(
          icon: AppIcon.cards,
          color: AppColors.red,
          title: 'Voltar para a sala de jogo $lastGameRoom',
          subtitle: 'Saiu sem querer? Toque para entrar de novo.',
          onTap: () => context.go('/jogo/entrar?codigo=$lastGameRoom'),
        ),
      for (final g in slowGames.take(4))
        if (gameRoom?.code != g.code)
          _MenuItem(
            icon: AppIcon.cards,
            color: g.myTurn ? AppColors.red : Colors.teal,
            title: g.myTurn
                ? 'Sua vez na partida lenta ${g.code}!'
                : 'Partida lenta ${g.code}',
            subtitle: !g.playing
                ? 'Esperando 4 pessoas (${g.people} na sala).'
                : g.myTurn
                ? (g.deadline == null
                      ? 'Toque para jogar.'
                      : 'Você tem ${timeLeftLabel(_secondsUntil(g.deadline!))} para jogar.')
                : 'Esperando a jogada de outra pessoa.',
            onTap: () => context.go('/jogo/entrar?codigo=${g.code}'),
          ),
      if (room != null)
        _MenuItem(
          icon: AppIcon.online,
          color: AppColors.red,
          title: 'Voltar para a sala',
          subtitle: room.snapshot == null
              ? 'Conectando…'
              : 'Sala ${room.snapshot!.code}',
          onTap: () => context.go('/marcador/sala'),
        )
      else if (lastRoom != null && user != null)
        _MenuItem(
          icon: AppIcon.online,
          color: AppColors.red,
          title: 'Voltar para a sala $lastRoom',
          subtitle: 'Saiu sem querer? Toque para entrar de novo.',
          onTap: () => context.go('/marcador/entrar?codigo=$lastRoom'),
        ),
      if (AndroidDownloadCard.isShown)
        _MenuItem(
          icon: AppIcon.download,
          color: AppColors.felt,
          title: 'Baixe o app para Android',
          subtitle: AndroidDownloadCard.subtitle,
          onTap: AndroidDownloadCard.open,
        ),
      if (PwaInstallTile.isShown)
        _MenuItem(
          icon: AppIcon.download,
          color: AppColors.felt,
          title: PwaInstallTile.title,
          subtitle: PwaInstallTile.subtitle,
          onTap: () => PwaInstallTile.open(context),
        ),
    ];
    final sections = <(String?, List<_MenuItem>)>[
      if (menu.isNotEmpty) (null, menu),
      (
        'Jogar',
        [
          _MenuItem(
            icon: AppIcon.cards,
            color: AppColors.purple,
            title: game == null ? 'Jogar truco' : 'Continuar jogo',
            subtitle: 'Contra o computador ou online com os amigos.',
            onTap: () => context.go(game == null ? '/jogo' : '/jogo/partida'),
          ),
          _MenuItem(
            icon: AppIcon.trophy,
            color: AppColors.red,
            title: 'Torneios',
            subtitle: hasAccount
                ? 'Mata-mata ou todos contra todos, no app.'
                : 'Entre com seu e-mail para usar.',
            onTap: hasAccount ? () => context.go('/torneios') : null,
          ),
          _MenuItem(
            icon: AppIcon.info,
            color: Colors.teal,
            title: 'Treinamento',
            subtitle: 'Situações de jogo com o professor. O básico é grátis.',
            onTap: () => context.push('/jogo/treinar'),
          ),
          _MenuItem(
            icon: AppIcon.trophy,
            color: AppColors.gold,
            title: 'Torneio contra o computador',
            subtitle: 'Você e um parceiro contra as duplas do computador.',
            onTap: () => context.push('/jogo/torneio-ia'),
          ),
          _MenuItem(
            icon: AppIcon.history,
            color: Colors.blueGrey,
            title: 'Mãos salvas',
            subtitle:
                'Reveja as partidas contra o computador, jogada a jogada.',
            onTap: () => context.push('/jogo/maos'),
          ),
        ],
      ),
      (
        'Marcador',
        [
          _MenuItem(
            icon: AppIcon.scoreboard,
            color: AppColors.felt,
            title: ongoing == null ? 'Novo marcador' : 'Continuar partida',
            subtitle: 'Marque os tentos de uma partida com baralho de verdade.',
            onTap: () => context.go(
              ongoing == null ? '/marcador/novo' : '/marcador/partida',
            ),
          ),
        ],
      ),
      (
        'Comunidade',
        [
          _MenuItem(
            icon: AppIcon.leaderboard,
            color: AppColors.gold,
            title: 'Ranking geral',
            subtitle: user == null
                ? 'Entre com sua conta para usar.'
                : 'Os melhores jogadores e duplas.',
            onTap: user == null ? null : () => context.go('/ranking'),
          ),
          _MenuItem(
            icon: AppIcon.groups,
            color: AppColors.blue,
            title: 'Grupos',
            subtitle: hasAccount
                ? 'Ranking só entre os seus amigos.'
                : 'Entre com seu e-mail para usar.',
            onTap: hasAccount ? () => context.go('/grupos') : null,
          ),
          if (hasAccount)
            _MenuItem(
              icon: AppIcon.medal,
              color: AppColors.gold,
              title: 'Conquistas',
              subtitle: 'Desafios das partidas rankeadas.',
              onTap: () => context.go('/conquistas'),
            ),
        ],
      ),
      (
        'Mais',
        [
          _MenuItem(
            icon: AppIcon.history,
            color: AppColors.orange,
            title: 'Histórico',
            subtitle: 'Partidas salvas neste aparelho.',
            onTap: () => context.go('/historico'),
          ),
          if (hasAccount)
            _MenuItem(
              icon: AppIcon.trophy,
              color: AppColors.gold,
              title: premium ? 'Premium ativo' : 'Truco Premium',
              subtitle: premium
                  ? 'Obrigado! Convide seus amigos com desconto.'
                  : 'Sem anúncios, grupos sem limite e visuais do placar.',
              onTap: () => context.go('/premium'),
            ),
        ],
      ),
    ];
    final muted = theme.textTheme.bodySmall?.copyWith(
      color: theme.textTheme.bodySmall?.color?.withValues(alpha: 0.6),
    );

    return AppScaffold(
      title: 'Truco!',
      largeTitle: true,
      maxWidth: 1040,
      actions: [
        IconButton(
          tooltip: 'Configurações',
          icon: Icon(context.icon(AppIcon.settings)),
          onPressed: () => context.go('/configuracoes'),
        ),
        if (user != null)
          IconButton(
            tooltip: user.isGuest
                ? 'Sair (e entrar com e-mail)'
                : 'Sair da conta',
            icon: Icon(context.icon(AppIcon.logout)),
            onPressed: () => auth.signOut(),
          ),
      ],
      children: [
        if (user?.displayName != null)
          Padding(
            padding: const EdgeInsets.fromLTRB(4, 0, 4, 16),
            child: Row(
              children: [
                Flexible(
                  child: GestureDetector(
                    onTap: user!.isGuest
                        ? null
                        : () => _accountMenu(context, ref),
                    child: Text(
                      'Olá, ${user.displayName}!',
                      overflow: TextOverflow.ellipsis,
                      style: theme.textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ),
                IconButton(
                  tooltip: 'Mudar meu nome',
                  icon: Icon(context.icon(AppIcon.edit), size: 20),
                  onPressed: () async {
                    final ent = await ref.read(entitlementsProvider.future);
                    if (!context.mounted) return;
                    final free =
                        !ent.canRename &&
                        !ref.read(authRepositoryProvider).usedFreeRename;
                    if (!ent.canRename && !free) {
                      showPremiumRequired(context, 'Mudar o nome');
                      return;
                    }
                    await _rename(
                      context,
                      ref,
                      user.displayName!,
                      freeRename: free,
                    );
                  },
                ),
              ],
            ),
          ),
        LayoutBuilder(
          builder: (context, constraints) {
            final wide = constraints.maxWidth >= AppBreakpoints.medium;
            return Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                for (final (header, items) in sections)
                  if (items.isNotEmpty)
                    wide
                        ? Padding(
                            padding: const EdgeInsets.only(bottom: 16),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                if (header != null)
                                  Padding(
                                    padding: const EdgeInsets.fromLTRB(
                                      4,
                                      8,
                                      4,
                                      12,
                                    ),
                                    child: Text(
                                      header,
                                      style: theme.textTheme.titleMedium,
                                    ),
                                  ),
                                _MenuGrid(
                                  items: items,
                                  width: constraints.maxWidth,
                                ),
                              ],
                            ),
                          )
                        : AppSection(
                            header: header,
                            children: [
                              for (final m in items)
                                AppTile(
                                  leading: AppTileIcon(
                                    m.icon,
                                    color: m.onTap == null
                                        ? Colors.grey
                                        : m.color,
                                  ),
                                  title: m.title,
                                  subtitle: m.subtitle,
                                  enabled: m.onTap != null,
                                  onTap: m.onTap,
                                ),
                            ],
                          ),
              ],
            );
          },
        ),
        if (!auth.isAvailable)
          Padding(
            padding: const EdgeInsets.only(top: 16),
            child: Text(
              'Modo offline: login, grupos e ranking ainda não estão configurados nesta versão.',
              style: theme.textTheme.bodySmall,
              textAlign: TextAlign.center,
            ),
          ),
        Padding(
          padding: const EdgeInsets.only(top: 16),
          child: Text(
            'Versão ${Env.commit}',
            style: muted,
            textAlign: TextAlign.center,
          ),
        ),
      ],
    );
  }
}

enum _AccountAction { delete, cancel }

/// Account options behind the greeting: for now, deleting the account
/// (required by Google Play for apps with sign-in).
Future<void> _accountMenu(BuildContext context, WidgetRef ref) async {
  final user = ref.read(authRepositoryProvider).currentUser;
  final action = await showAppDialog<_AccountAction>(
    context,
    title: 'Sua conta',
    message: user?.email,
    actions: const [
      AppDialogAction(
        label: 'Excluir minha conta',
        value: _AccountAction.delete,
        isDestructive: true,
      ),
      AppDialogAction(
        label: 'Fechar',
        value: _AccountAction.cancel,
        isPrimary: true,
      ),
    ],
  );
  if (action != _AccountAction.delete || !context.mounted) return;
  final sure = await showAppDialog<bool>(
    context,
    title: 'Excluir a conta?',
    message:
        'Seu e-mail, nome, grupos, pontuação e o Premium serão apagados e não '
        'dá para desfazer. As partidas continuam no histórico dos outros '
        'jogadores, sem o seu nome vinculado à conta.',
    actions: const [
      AppDialogAction(label: 'Cancelar', value: false, isPrimary: true),
      AppDialogAction(label: 'Excluir', value: true, isDestructive: true),
    ],
  );
  if (sure != true || !context.mounted) return;
  try {
    await ref.read(authRepositoryProvider).deleteAccount();
    if (context.mounted) showAppToast(context, 'Conta excluída.');
  } on Object {
    if (context.mounted) {
      showAppToast(context, 'Não foi possível excluir a conta. Tente de novo.');
    }
  }
}

/// Changes the name shown to other players and in the rankings.
Future<void> _rename(
  BuildContext context,
  WidgetRef ref,
  String current, {
  bool freeRename = false,
}) async {
  final name = TextEditingController(text: current);
  final ok = await showAppDialog<bool>(
    context,
    title: 'Seu nome',
    content: Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          AppTextField(
            controller: name,
            label: 'Nome',
            autofocus: true,
            maxLength: 24,
            textCapitalization: TextCapitalization.words,
          ),
          if (freeRename)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(
                'Sem o Premium, dá para trocar o nome uma vez.',
                style: Theme.of(context).textTheme.bodySmall,
              ),
            ),
        ],
      ),
    ),
    actions: const [
      AppDialogAction(label: 'Cancelar', value: false),
      AppDialogAction(label: 'Salvar', value: true, isPrimary: true),
    ],
  );
  final value = name.text.trim();
  name.dispose();
  if (ok != true || value == current || !context.mounted) return;
  if (value.length < 2) {
    showAppToast(context, 'O nome precisa ter pelo menos 2 letras.');
    return;
  }
  try {
    await ref
        .read(authRepositoryProvider)
        .setDisplayName(value, freeRename: freeRename);
    if (context.mounted) showAppToast(context, 'Nome atualizado');
  } on Object {
    if (context.mounted) {
      showAppToast(context, 'Não foi possível mudar o nome. Tente de novo.');
    }
  }
}

class _MenuItem {
  const _MenuItem({
    required this.icon,
    required this.color,
    required this.title,
    required this.subtitle,
    this.onTap,
  });

  final AppIcon icon;
  final Color color;
  final String title;
  final String subtitle;
  final VoidCallback? onTap;
}

/// Tablet and desktop home: the menu as a grid of cards.
class _MenuGrid extends StatelessWidget {
  const _MenuGrid({required this.items, required this.width});

  final List<_MenuItem> items;
  final double width;

  @override
  Widget build(BuildContext context) {
    const gap = 16.0;
    final columns = width >= AppBreakpoints.expanded ? 3 : 2;
    final tileWidth = (width - gap * (columns - 1)) / columns;
    return Wrap(
      spacing: gap,
      runSpacing: gap,
      children: [
        for (final m in items)
          SizedBox(
            width: tileWidth,
            height: 168,
            child: _MenuCard(item: m),
          ),
      ],
    );
  }
}

class _MenuCard extends StatelessWidget {
  const _MenuCard({required this.item});

  final _MenuItem item;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final enabled = item.onTap != null;
    return AppCard(
      onTap: item.onTap,
      padding: const EdgeInsets.all(20),
      child: Opacity(
        opacity: enabled ? 1 : 0.45,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            AppTileIcon(item.icon, color: enabled ? item.color : Colors.grey),
            const Spacer(),
            Text(
              item.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              item.subtitle,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

int _secondsUntil(DateTime t) {
  final s = t.difference(DateTime.now()).inSeconds;
  return s < 0 ? 0 : s;
}
