alter table public.solo_leveling_records drop constraint if exists solo_leveling_records_kind_check;
alter table public.solo_leveling_records add constraint solo_leveling_records_kind_check check (kind in ('gate','mission','guild','monster','item','skill','raid'));
alter table public.solo_leveling_records add column if not exists is_secret boolean not null default false;
drop policy if exists solo_leveling_records_read on public.solo_leveling_records;
create policy solo_leveling_records_read on public.solo_leveling_records for select to authenticated using (
 public.has_role(campaign_id, array['owner','master']::member_role[])
 or (is_secret = false and public.has_role(campaign_id, array['player','observer']::member_role[]))
);
drop policy if exists solo_leveling_records_manage on public.solo_leveling_records;
create policy solo_leveling_records_manage on public.solo_leveling_records for all to authenticated
 using (public.has_role(campaign_id, array['owner','master']::member_role[]))
 with check (public.has_role(campaign_id, array['owner','master']::member_role[]));
