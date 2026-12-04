-- Tournaments against the computer: played on the device, so the app
-- reports the achievements they earn (low stakes, like the Treinamento
-- exams: no ranking, no Elo). Only these ids can be unlocked this way.

create or replace function public.unlock_cpu_achievement(p_achievement text)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if p_achievement not in (
    'cpu_champion', 'cpu_champion_5', 'cpu_champion_25', 'cpu_knockout',
    'cpu_double', 'cpu_round_robin', 'cpu_cup', 'cpu_all_formats',
    'cpu_eight', 'cpu_unbeaten', 'cpu_bo5_final', 'cpu_shutout_final',
    'cpu_random_partner', 'cpu_easy_partner', 'cpu_partners_10'
  ) then
    raise exception 'not a computer tournament achievement';
  end if;
  if auth.uid() is null or not public.is_full_account() then
    raise exception 'full accounts only';
  end if;
  perform public._unlock(auth.uid(), p_achievement, null, now());
end;
$$;

revoke execute on function public.unlock_cpu_achievement from public, anon;
grant execute on function public.unlock_cpu_achievement to authenticated;
