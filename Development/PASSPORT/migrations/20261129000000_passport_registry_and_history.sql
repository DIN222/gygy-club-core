-- GY-GY Passport server-side registry and OFFICE registration history
-- Applied to Supabase project momzokofmunrbwgtwepi on 2026-11-29.
-- IDs use a global sequence; the random suffix preserves the current visible ID pattern.

create sequence if not exists public.passport_id_seq
  start with 178 increment by 1 minvalue 1 no cycle;

create table if not exists public.passport_registry (
  passport_id text primary key,
  status text not null check (status in ('active', 'superseded')),
  owner_secret_hash text,
  profile jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  superseded_at timestamptz,
  superseded_by text references public.passport_registry(passport_id),
  constraint passport_registry_status_link_check check (
    (status = 'active' and superseded_by is null and superseded_at is null)
    or
    (status = 'superseded' and superseded_by is not null and superseded_at is not null)
  ),
  constraint passport_registry_secret_hash_check check (
    owner_secret_hash is null or owner_secret_hash ~ '^[0-9a-f]{64}$'
  )
);

create table if not exists public.passport_events (
  id bigint generated always as identity primary key,
  request_id uuid not null unique,
  event_type text not null check (
    event_type in ('initial_registration', 'legacy_transition', 'reregistration')
  ),
  old_passport_id text,
  new_passport_id text not null references public.passport_registry(passport_id),
  changed_fields jsonb not null default '{}'::jsonb,
  result text not null check (result = 'success'),
  created_at timestamptz not null default now()
);

alter table public.passport_registry enable row level security;
alter table public.passport_events enable row level security;

revoke all on table public.passport_registry from public, anon, authenticated, service_role;
revoke all on table public.passport_events from public, anon, authenticated, service_role;
revoke all on sequence public.passport_id_seq from public, anon, authenticated, service_role;

create or replace function public.issue_passport_registration(
  p_request_id uuid,
  p_previous_id text,
  p_previous_secret_hash text,
  p_new_secret_hash text,
  p_legacy_claim boolean,
  p_profile jsonb,
  p_previous_profile jsonb,
  p_changes jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_old_status text;
  v_old_secret_hash text;
  v_new_id text;
  v_seq bigint;
  v_event_type text;
  v_existing_event public.passport_events%rowtype;
  v_existing_secret_hash text;
begin
  if p_request_id is null then
    raise exception using errcode = 'P0001', message = 'REQUEST_ID_REQUIRED';
  end if;
  if p_new_secret_hash is null or p_new_secret_hash !~ '^[0-9a-f]{64}$' then
    raise exception using errcode = 'P0001', message = 'NEW_SECRET_INVALID';
  end if;
  if p_previous_secret_hash is not null and p_previous_secret_hash !~ '^[0-9a-f]{64}$' then
    raise exception using errcode = 'P0001', message = 'PREVIOUS_SECRET_INVALID';
  end if;
  if jsonb_typeof(coalesce(p_profile, '{}'::jsonb)) <> 'object' then
    raise exception using errcode = 'P0001', message = 'PROFILE_INVALID';
  end if;

  select * into v_existing_event
  from public.passport_events
  where request_id = p_request_id;

  if found then
    select owner_secret_hash into v_existing_secret_hash
    from public.passport_registry
    where passport_id = v_existing_event.new_passport_id;

    if v_existing_secret_hash = p_new_secret_hash then
      return jsonb_build_object(
        'passport_id', v_existing_event.new_passport_id,
        'previous_id', v_existing_event.old_passport_id,
        'event_type', v_existing_event.event_type,
        'replayed', true
      );
    end if;
    raise exception using errcode = 'P0001', message = 'REQUEST_ID_CONFLICT';
  end if;

  if p_previous_id is null or btrim(p_previous_id) = '' then
    if p_legacy_claim or p_previous_secret_hash is not null then
      raise exception using errcode = 'P0001', message = 'INITIAL_REGISTRATION_INVALID';
    end if;
    v_event_type := 'initial_registration';
  else
    if p_legacy_claim then
      if p_previous_secret_hash is not null then
        raise exception using errcode = 'P0001', message = 'LEGACY_CLAIM_INVALID';
      end if;
      perform 1 from public.passport_registry
      where passport_id = p_previous_id;
      if found then
        raise exception using errcode = 'P0001', message = 'LEGACY_PASSPORT_ALREADY_CLAIMED';
      end if;
      v_event_type := 'legacy_transition';
    else
      select status, owner_secret_hash
        into v_old_status, v_old_secret_hash
      from public.passport_registry
      where passport_id = p_previous_id
      for update;

      if not found then
        raise exception using errcode = 'P0001', message = 'PASSPORT_NOT_REGISTERED';
      end if;
      if v_old_status <> 'active' then
        raise exception using errcode = 'P0001', message = 'PASSPORT_ALREADY_SUPERSEDED';
      end if;
      if v_old_secret_hash is null or p_previous_secret_hash is null
         or v_old_secret_hash <> p_previous_secret_hash then
        raise exception using errcode = 'P0001', message = 'OWNERSHIP_PROOF_FAILED';
      end if;
      v_event_type := 'reregistration';
    end if;
  end if;

  v_seq := nextval('public.passport_id_seq'::regclass);
  v_new_id := '#GY-' || v_seq::text || '-' ||
    lpad((floor(random() * 9000)::integer + 1000)::text, 4, '0');

  insert into public.passport_registry (
    passport_id, status, owner_secret_hash, profile
  ) values (
    v_new_id, 'active', p_new_secret_hash, coalesce(p_profile, '{}'::jsonb)
  );

  if p_previous_id is not null and btrim(p_previous_id) <> '' then
    if p_legacy_claim then
      insert into public.passport_registry (
        passport_id, status, owner_secret_hash, profile,
        superseded_at, superseded_by
      ) values (
        p_previous_id, 'superseded', null,
        coalesce(p_previous_profile, '{}'::jsonb),
        now(), v_new_id
      );
    else
      update public.passport_registry
      set status = 'superseded',
          superseded_at = now(),
          superseded_by = v_new_id
      where passport_id = p_previous_id;
    end if;
  end if;

  insert into public.passport_events (
    request_id, event_type, old_passport_id, new_passport_id,
    changed_fields, result
  ) values (
    p_request_id, v_event_type, p_previous_id, v_new_id,
    coalesce(p_changes, '{}'::jsonb), 'success'
  );

  return jsonb_build_object(
    'passport_id', v_new_id,
    'previous_id', p_previous_id,
    'event_type', v_event_type,
    'replayed', false
  );
end;
$$;

revoke all on function public.issue_passport_registration(
  uuid, text, text, text, boolean, jsonb, jsonb, jsonb
) from public, anon, authenticated;
grant execute on function public.issue_passport_registration(
  uuid, text, text, text, boolean, jsonb, jsonb, jsonb
) to service_role;

comment on table public.passport_registry is
  'Server-side Passport ID registry. Direct client access is denied; changes are made through the registration Edge Function.';
comment on table public.passport_events is
  'Append-only OFFICE history of Passport registrations and ID replacements.';
