-- Copa: a group stage (everyone against everyone in the group) and a
-- crossed knockout of the first two of each group. Group matches carry
-- their group (0: A); the knockout starts at round 50.

alter table public.tournaments drop constraint if exists tournaments_format_check;
alter table public.tournaments add constraint tournaments_format_check
  check (format in ('knockout', 'round_robin', 'double_elimination', 'cup'));

alter table public.tournament_matches
  add column if not exists group_no smallint;
