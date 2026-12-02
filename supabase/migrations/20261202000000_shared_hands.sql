-- "Mãos salvas": a hand shared by link (truco.mytrophies.app/mao/?id=...).
-- The payload is the saved game as the app keeps it (rules, seed, log up to
-- the end of the hand, whose eyes it is seen through). Anyone with the link
-- can read it, signed in or not; only its owner can create or delete it.

create table public.shared_hands (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  payload jsonb not null check (octet_length(payload::text) < 200000),
  created_at timestamptz not null default now()
);

alter table public.shared_hands enable row level security;

create policy "anyone with the link reads"
  on public.shared_hands for select to anon, authenticated
  using (true);

create policy "owners share"
  on public.shared_hands for insert to authenticated
  with check (owner_id = auth.uid());

create policy "owners delete"
  on public.shared_hands for delete to authenticated
  using (owner_id = auth.uid());

grant select on public.shared_hands to anon, authenticated;
grant insert (payload), delete on public.shared_hands to authenticated;
