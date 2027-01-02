alter table public.solo_leveling_records drop constraint if exists solo_leveling_records_kind_check;
alter table public.solo_leveling_records add constraint solo_leveling_records_kind_check check (kind in ('gate','mission','guild','monster','item','skill','raid','shadow_request'));
alter table public.solo_leveling_records drop constraint if exists solo_leveling_records_status_check;
alter table public.solo_leveling_records add constraint solo_leveling_records_status_check check (status in ('open','active','completed','failed','closed','pending','approved','rejected','detected','unstable','break'));
drop policy if exists solo_leveling_shadow_request on public.solo_leveling_records;
create policy solo_leveling_shadow_request on public.solo_leveling_records for insert to authenticated
 with check (
  kind='shadow_request' and created_by=auth.uid()
  and public.has_role(campaign_id,array['player']::member_role[])
 );
