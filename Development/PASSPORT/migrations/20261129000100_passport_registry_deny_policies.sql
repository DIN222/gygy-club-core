-- Explicit default-deny policies for Passport registry/history.
-- Direct table grants are also revoked; the Edge Function calls the SECURITY DEFINER RPC.
create policy passport_registry_deny_all
  on public.passport_registry
  for all to public
  using (false)
  with check (false);

create policy passport_events_deny_all
  on public.passport_events
  for all to public
  using (false)
  with check (false);
