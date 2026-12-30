create table items (id uuid primary key default gen_random_uuid(), character_id uuid not null references characters on delete cascade,
  name text not null, qty int not null default 1 check (qty >= 0), notes text not null default '');
create table creatures (id uuid primary key default gen_random_uuid(), campaign_id uuid not null references campaigns on delete cascade,
  name text not null, data jsonb not null default '{}', secret boolean not null default true);
alter table items enable row level security; alter table creatures enable row level security;
create policy it_all on items for all to authenticated
  using (exists(select 1 from characters c where c.id = character_id)) with check (exists(select 1 from characters c where c.id = character_id));
create policy cr_read on creatures for select to authenticated using (has_role(campaign_id,'{owner,master}') or (not secret and has_role(campaign_id,'{player,observer}')));
create policy cr_gm on creatures for all to authenticated using (has_role(campaign_id,'{owner,master}')) with check (has_role(campaign_id,'{owner,master}'));
grant select, insert, update, delete on items, creatures to authenticated;
alter table campaigns add column active_map text not null default 'sede';
