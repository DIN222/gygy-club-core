-- Rate limit the public participant registration endpoint.
create table if not exists public.passport_registration_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default date_trunc('hour', now()),
  request_count integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.passport_registration_limits enable row level security;
revoke all on public.passport_registration_limits from public, anon, authenticated;
grant all on public.passport_registration_limits to service_role;

create or replace function public.check_passport_registration_rate_limit(p_ip text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_count integer;
  v_window timestamptz := date_trunc('hour', now());
  v_hash text := md5(coalesce(nullif(p_ip, ''), 'unknown'));
begin
  insert into public.passport_registration_limits(ip_hash,window_started_at,request_count,updated_at)
  values(v_hash,v_window,1,now())
  on conflict(ip_hash) do update
    set request_count = case
          when public.passport_registration_limits.window_started_at < v_window then 1
          else public.passport_registration_limits.request_count + 1
        end,
        window_started_at = v_window,
        updated_at = now()
  returning request_count into v_count;
  return v_count <= 20;
end;
$$;
revoke all on function public.check_passport_registration_rate_limit(text) from public, anon, authenticated;
grant execute on function public.check_passport_registration_rate_limit(text) to service_role;
