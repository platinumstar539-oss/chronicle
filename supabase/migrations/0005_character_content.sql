-- Restores the character equipment/technique tables expected by 0006_master_fields.
create table vital_instruments (
  id uuid primary key default gen_random_uuid(),
  character_id uuid not null references characters(id) on delete cascade,
  name text not null default '',
  description text not null default '',
  approved boolean not null default false
);
create table techniques (
  id uuid primary key default gen_random_uuid(),
  character_id uuid not null references characters(id) on delete cascade,
  name text not null default '',
  description text not null default '',
  cost integer not null default 0 check (cost >= 0),
  approved boolean not null default false
);

create function guard_character_content_approval() returns trigger
language plpgsql set search_path = public as $$
declare campaign uuid;
begin
  select campaign_id into campaign from characters where id = new.character_id;
  if not has_role(campaign, '{owner,master}') then
    new.approved := false;
  end if;
  return new;
end $$;

create trigger vital_instrument_approval
before insert or update on vital_instruments
for each row execute function guard_character_content_approval();
create trigger technique_approval
before insert or update on techniques
for each row execute function guard_character_content_approval();

alter table vital_instruments enable row level security;
alter table techniques enable row level security;

create policy vital_instruments_read on vital_instruments for select to authenticated
using (exists (select 1 from characters c where c.id = character_id
  and (has_role(c.campaign_id, '{owner,master,player,observer}'))));
create policy vital_instruments_manage on vital_instruments for all to authenticated
using (exists (select 1 from characters c where c.id = character_id
  and (has_role(c.campaign_id, '{owner,master}') or (c.owner_id = auth.uid() and has_role(c.campaign_id, '{player}')))))
with check (exists (select 1 from characters c where c.id = character_id
  and (has_role(c.campaign_id, '{owner,master}') or (c.owner_id = auth.uid() and has_role(c.campaign_id, '{player}')))));

create policy techniques_read on techniques for select to authenticated
using (exists (select 1 from characters c where c.id = character_id
  and has_role(c.campaign_id, '{owner,master,player,observer}')));
create policy techniques_manage on techniques for all to authenticated
using (exists (select 1 from characters c where c.id = character_id
  and (has_role(c.campaign_id, '{owner,master}') or (c.owner_id = auth.uid() and has_role(c.campaign_id, '{player}')))))
with check (exists (select 1 from characters c where c.id = character_id
  and (has_role(c.campaign_id, '{owner,master}') or (c.owner_id = auth.uid() and has_role(c.campaign_id, '{player}')))));

grant select, insert, update, delete on vital_instruments, techniques to authenticated;
