import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../data/ai_tournament_repository.dart';
import '../../data/auth_repository.dart';
import '../../data/entitlements.dart';
import '../../data/tournaments.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import '../premium/premium_screen.dart';

/// "Torneios": mine, the ones open for sign-up, creating one.
class TournamentsScreen extends ConsumerWidget {
  const TournamentsScreen({super.key});

  Future<void> _create(BuildContext context, WidgetRef ref) async {
    final ent = await ref.read(entitlementsProvider.future);
    if (!context.mounted) return;
    if (!ent.isPremium && Entitlements.gatesEnabled) {
      await showPremiumRequired(context, 'Criar torneios');
      return;
    }
    context.push('/torneios/novo');
  }

  Future<void> _byCode(BuildContext context, WidgetRef ref) async {
    final code = TextEditingController();
    final ok = await showAppDialog<bool>(
      context,
      title: 'Entrar com código',
      content: Padding(
        padding: const EdgeInsets.only(top: 12),
        child: AppTextField(
          controller: code,
          label: 'Código do torneio',
          autofocus: true,
          maxLength: 6,
          textCapitalization: TextCapitalization.characters,
        ),
      ),
      actions: const [
        AppDialogAction(label: 'Cancelar', value: false),
        AppDialogAction(label: 'Abrir', value: true, isPrimary: true),
      ],
    );
    final text = code.text;
    code.dispose();
    if (ok != true || !context.mounted) return;
    final id = await ref
        .read(tournamentsRepositoryProvider)
        ?.idByCode(text)
        .catchError((Object _) => null);
    if (!context.mounted) return;
    if (id == null) {
      showAppToast(context, 'Nenhum torneio com esse código.');
      return;
    }
    context.push('/torneios/$id');
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(currentUserProvider).value;
    final list = ref.watch(tournamentsProvider);
    final ai = ref.watch(aiTournamentProvider);
    final aiSection = AppSection(
      header: 'Contra o computador',
      footer:
          'Você e um parceiro contra as duplas do computador, neste '
          'aparelho e sem internet.',
      children: [
        AppTile(
          key: const ValueKey('ai-tournament'),
          title: ai == null
              ? 'Torneio contra o computador'
              : 'Continuar o torneio contra o computador',
          subtitle: ai == null
              ? 'Mata-mata ou todos contra todos, com 4 ou 8 duplas.'
              : ai.finished
              ? 'Encerrado. Toque para ver o resultado.'
              : 'Em andamento.',
          leading: const AppTileIcon(AppIcon.trophy, color: Colors.amber),
          onTap: () => context.push('/jogo/torneio-ia'),
        ),
      ],
    );
    if (user == null || user.isGuest) {
      return AppScaffold(
        title: 'Torneios',
        children: [
          aiSection,
          const AppSection(
            header: 'Online',
            children: [
              AppTile(
                title:
                    'Entre com seu e-mail para participar de torneios '
                    'online.',
              ),
            ],
          ),
        ],
      );
    }
    List<Widget> tiles(List<Tournament> ts, String empty) => ts.isEmpty
        ? [AppTile(title: empty)]
        : [for (final t in ts) TournamentTile(t)];
    return AppScaffold(
      title: 'Torneios',
      onRefresh: () async => ref.invalidate(tournamentsProvider),
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 24),
          child: Row(
            children: [
              Expanded(
                child: AppButton(
                  label: 'Criar torneio',
                  icon: context.icon(AppIcon.add),
                  onPressed: () => _create(context, ref),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: AppButton(
                  label: 'Entrar com código',
                  tonal: true,
                  onPressed: () => _byCode(context, ref),
                ),
              ),
            ],
          ),
        ),
        ...list.when(
          loading: () => const [Center(child: AppProgress())],
          error: (e, _) => [
            AppSection(
              children: [
                AppTile(title: 'Não foi possível carregar os torneios.'),
              ],
            ),
          ],
          data: (d) => [
            aiSection,
            AppSection(
              header: 'Meus torneios em andamento',
              footer: 'Os torneios encerrados ficam no Histórico.',
              children: tiles(
                d.mine.where((t) => !t.isOver).toList(),
                'Nenhum torneio seu em andamento.',
              ),
            ),
            AppSection(
              header: 'Inscrições abertas',
              footer:
                  'Torneios públicos e dos seus grupos. Criar um torneio faz '
                  'parte do Premium; participar é grátis.',
              children: tiles(d.open, 'Nenhum torneio com inscrições abertas.'),
            ),
          ],
        ),
      ],
    );
  }
}

/// One tournament in a list (name, status, who can join, format).
class TournamentTile extends StatelessWidget {
  const TournamentTile(this.t, {super.key});

  final Tournament t;

  @override
  Widget build(BuildContext context) => AppTile(
    leading: AppTileIcon(
      AppIcon.trophy,
      color: switch (t.status) {
        TournamentStatus.open => Colors.teal,
        TournamentStatus.running => Colors.red,
        _ => Colors.blueGrey,
      },
    ),
    title: t.name,
    subtitle: [
      switch (t.status) {
        TournamentStatus.open => 'Inscrições abertas',
        TournamentStatus.running => 'Em andamento',
        TournamentStatus.finished => 'Encerrado',
        TournamentStatus.cancelled => 'Cancelado',
      },
      t.groupName == null ? 'público' : 'grupo ${t.groupName}',
      t.format.label.toLowerCase(),
    ].join(' · '),
    onTap: () => context.push('/torneios/${t.id}'),
  );
}
