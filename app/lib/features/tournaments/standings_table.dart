import 'package:flutter/material.dart';

import '../../ui/adaptive/adaptive_widgets.dart';
import '../../ui/theme/app_theme.dart';

/// One team in a [StandingsTable].
typedef StandingsLine = ({
  String name,
  int played,
  int wins,
  int games,
  int balance,
  bool isMe,
});

/// A tournament table like a football league table: position, team, games,
/// wins, losses, the balance of games in the series ([series] only) and the
/// balance of tentos. The first [qualify] places are
/// gold (they go on to the knockout); with [medals], the first three get
/// gold, silver and bronze instead (a round robin, where the table is the
/// result).
class StandingsTable extends StatelessWidget {
  const StandingsTable({
    super.key,
    required this.lines,
    this.header,
    this.footer,
    this.qualify = 0,
    this.medals = false,
    this.series = false,
  });

  /// Matches are series (best of 3 or 5): a column for the balance of games.
  final bool series;

  final List<StandingsLine> lines;
  final String? header;
  final String? footer;
  final int qualify;
  final bool medals;

  @override
  Widget build(BuildContext context) => AppSection(
    header: header,
    footer: footer,
    children: [
      _Row.header(series: series),
      for (final (i, l) in lines.indexed)
        _Row(
          position: i + 1,
          line: l,
          series: series,
          qualifies: i < qualify,
          medal: !medals
              ? null
              : switch (i) {
                  0 => AppColors.gold,
                  1 => Colors.blueGrey,
                  2 => Colors.brown,
                  _ => null,
                },
        ),
    ],
  );
}

class _Row extends StatelessWidget {
  const _Row({
    required this.position,
    required this.line,
    required this.qualifies,
    required this.medal,
    required this.series,
  });

  const _Row.header({required this.series})
    : position = 0,
      line = null,
      qualifies = false,
      medal = null;

  final int position;
  final StandingsLine? line;
  final bool qualifies;
  final Color? medal;
  final bool series;

  static const _pos = 30.0;
  static const _num = 30.0;
  static const _saldo = 40.0;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final l = line;
    final numbers = theme.textTheme.bodyMedium?.copyWith(
      fontFeatures: const [FontFeature.tabularFigures()],
    );
    final head = theme.textTheme.labelMedium?.copyWith(
      color: theme.colorScheme.onSurfaceVariant,
      fontWeight: FontWeight.w600,
    );

    Widget cell(String text, double width, {TextStyle? style}) => SizedBox(
      width: width,
      child: Text(
        text,
        textAlign: TextAlign.center,
        style: style ?? (l == null ? head : numbers),
      ),
    );

    final Widget pos;
    final Widget name;
    if (l == null) {
      pos = cell('#', _pos);
      name = Text('Dupla', style: head);
    } else {
      final badge = qualifies ? AppColors.gold : medal;
      pos = SizedBox(
        width: _pos,
        child: Center(
          child: CircleAvatar(
            radius: 12,
            backgroundColor: badge ?? theme.colorScheme.surfaceContainerHighest,
            foregroundColor: badge == null
                ? theme.colorScheme.onSurface
                : Colors.white,
            child: Text(
              '$position',
              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
            ),
          ),
        ),
      );
      name = Text(
        l.name,
        maxLines: 2,
        overflow: TextOverflow.ellipsis,
        style: theme.textTheme.bodyMedium?.copyWith(
          fontWeight: l.isMe ? FontWeight.w700 : FontWeight.w500,
        ),
      );
    }

    String signed(int n) => n > 0
        ? '+$n'
        : n < 0
        ? '−${-n}'
        : '0';
    final saldoText = signed(l?.balance ?? 0);
    final row = Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 10),
      child: Row(
        children: [
          pos,
          const SizedBox(width: 6),
          Expanded(child: name),
          cell(l == null ? 'J' : '${l.played}', _num),
          cell(
            l == null ? 'V' : '${l.wins}',
            _num,
            style: l == null
                ? head
                : numbers?.copyWith(fontWeight: FontWeight.w700),
          ),
          cell(l == null ? 'D' : '${l.played - l.wins}', _num),
          if (series) cell(l == null ? 'SP' : signed(l.games), _saldo),
          cell(l == null ? 'ST' : saldoText, _saldo),
        ],
      ),
    );
    final tint = l == null
        ? null
        : l.isMe
        ? theme.colorScheme.primaryContainer.withValues(alpha: 0.5)
        : qualifies
        ? AppColors.gold.withValues(alpha: 0.14)
        : null;
    if (tint == null && !qualifies) return row;
    return DecoratedBox(
      decoration: BoxDecoration(
        color: tint,
        border: qualifies
            ? const Border(left: BorderSide(color: AppColors.gold, width: 4))
            : null,
      ),
      child: row,
    );
  }
}

/// The legend under a table: the columns and the order of the criteria.
String standingsLegend({required bool series}) => series
    ? 'J séries · V vitórias · D derrotas · SP saldo de partidas · '
          'ST saldo de tentos. Ordem: vitórias, saldo de partidas, confronto '
          'direto, saldo de tentos.'
    : 'J jogos · V vitórias · D derrotas · ST saldo de tentos. Ordem: '
          'vitórias, confronto direto, saldo de tentos.';
