alter table public.solo_leveling_records drop constraint if exists solo_leveling_records_kind_check;
alter table public.solo_leveling_records add constraint solo_leveling_records_kind_check check (kind in ('gate','mission','guild','monster','item','skill','raid','shadow_request','awakening_request','event'));
drop policy if exists solo_leveling_awakening_request on public.solo_leveling_records;
create policy solo_leveling_awakening_request on public.solo_leveling_records for insert to authenticated
 with check (
  kind='awakening_request' and created_by=auth.uid()
  and public.has_role(campaign_id,array['player']::member_role[])
 );
