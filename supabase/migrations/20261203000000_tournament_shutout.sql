-- "12 × 0 elimina": in a tournament with series (best of 3 or 5), a game
-- won 12 × 0 ends the series at once.
alter table public.tournaments
  add column shutout_ends boolean not null default false;
