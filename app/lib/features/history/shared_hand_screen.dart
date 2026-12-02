import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../data/shared_hands.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import 'replay_screen.dart';

/// A hand someone shared by link: loads it and opens the replayer. Works
/// without an account.
class SharedHandScreen extends ConsumerWidget {
  const SharedHandScreen({super.key, required this.id});

  final String? id;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final id = this.id;
    if (id == null || id.isEmpty) return const _Missing();
    return FutureBuilder(
      future: ref.read(sharedHandsProvider).load(id),
      builder: (context, snap) {
        if (snap.connectionState != ConnectionState.done) {
          return const AppScaffold(
            title: 'Mão compartilhada',
            body: Center(child: AppProgress()),
          );
        }
        final shared = snap.data;
        if (shared == null) return const _Missing();
        return ReplayScreen(shared: shared.game, hand: shared.hand);
      },
    );
  }
}

class _Missing extends StatelessWidget {
  const _Missing();

  @override
  Widget build(BuildContext context) => const AppScaffold(
    title: 'Mão compartilhada',
    body: Center(
      child: Padding(
        padding: EdgeInsets.all(24),
        child: Text(
          'Não encontramos essa mão. O link pode estar incompleto.',
          textAlign: TextAlign.center,
        ),
      ),
    ),
  );
}
