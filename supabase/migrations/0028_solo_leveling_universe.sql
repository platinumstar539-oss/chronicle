insert into public.universes (id,name) values ('solo-leveling','Solo Leveling') on conflict (id) do update set name=excluded.name;
create table if not exists public.solo_leveling_records (
 id uuid primary key default gen_random_uuid(),
 campaign_id uuid not null references public.campaigns(id) on delete cascade,
 kind text not null check (kind in ('gate','mission','guild')),
 title text not null check (length(title) between 1 and 100),
 payload jsonb not null default '{}'::jsonb,
 status text not null default 'open' check (status in ('open','active','completed','failed','closed')),
 created_by uuid not null default auth.uid() references auth.users(id),
 created_at timestamptz not null default now()
);
create index if not exists solo_leveling_records_campaign_kind_idx on public.solo_leveling_records(campaign_id,kind,created_at desc);
alter table public.solo_leveling_records enable row level security;
drop policy if exists solo_leveling_records_read on public.solo_leveling_records;
create policy solo_leveling_records_read on public.solo_leveling_records for select to authenticated using (public.has_role(campaign_id, array['owner','master','player','observer']::member_role[]));
drop policy if exists solo_leveling_records_manage on public.solo_leveling_records;
create policy solo_leveling_records_manage on public.solo_leveling_records for all to authenticated using (public.has_role(campaign_id, array['owner','master']::member_role[])) with check (public.has_role(campaign_id, array['owner','master']::member_role[]));
revoke all on public.solo_leveling_records from anon, authenticated;
grant select,insert,update,delete on public.solo_leveling_records to authenticated;
