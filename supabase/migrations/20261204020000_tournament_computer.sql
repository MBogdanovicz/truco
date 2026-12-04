-- "Completar com o computador": when the tournament starts, whoever is
-- left alone gets a computer partner and computer pairs fill it up to
-- max_teams, at bot_level. Computer players have no account: player_a /
-- player_b stay null and bot_a / bot_b say the computer plays that seat.

alter table public.tournaments
  add column if not exists bot_level text
    check (bot_level is null or bot_level in ('easy', 'medium', 'hard'));

alter table public.tournament_teams alter column player_a drop not null;
alter table public.tournament_teams
  add column if not exists bot_a boolean not null default false,
  add column if not exists bot_b boolean not null default false;
