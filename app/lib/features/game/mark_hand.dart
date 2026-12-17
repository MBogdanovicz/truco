import 'package:flutter/material.dart';

import '../../ui/adaptive/adaptive_widgets.dart';

/// The 🔖 at the table: marks the hand (asking for an optional note) or, if
/// it was marked, unmarks it.
Future<void> toggleMarkWithNote(
  BuildContext context, {
  required int hand,
  required bool marked,
  required void Function(int hand) unmark,
  required void Function(int hand, String note) mark,
}) async {
  // [hand] is the one on the table when the 🔖 was tapped: the next hand
  // may start while the note is typed, and it isn't the one wanted.
  if (marked) {
    unmark(hand);
    showAppToast(context, 'Mão $hand desmarcada.');
    return;
  }
  // Not disposed: the dialog still uses it while it closes.
  final note = TextEditingController();
  final ok = await showAppDialog<bool>(
    context,
    title: 'Marcar a mão $hand',
    content: Padding(
      padding: const EdgeInsets.only(top: 12),
      child: AppTextField(
        controller: note,
        label: 'Nota (opcional)',
        maxLength: 120,
      ),
    ),
    actions: const [
      AppDialogAction(label: 'Cancelar', value: false),
      AppDialogAction(label: 'Marcar', value: true, isPrimary: true),
    ],
  );
  if (ok != true) return;
  mark(hand, note.text);
  if (context.mounted) {
    showAppToast(context, 'Mão $hand marcada. Veja em Mãos salvas.');
  }
}
