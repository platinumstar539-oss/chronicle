create type member_role as enum ('owner','master','player','observer');
create table campaigns (id uuid primary key default gen_random_uuid(), universe_id text not null references universes,
  owner_id uuid not null default auth.uid() references auth.users, name text not null check (length(name) between 1 and 80));
create table campaign_members (campaign_id uuid references campaigns on delete cascade,
  user_id uuid references auth.users on delete cascade, role member_role not null, primary key (campaign_id, user_id));
create table characters (id uuid primary key default gen_random_uuid(), campaign_id uuid not null references campaigns on delete cascade,
  owner_id uuid not null default auth.uid() references auth.users, name text not null,
  sheet jsonb not null default '{}', approved boolean not null default false);

create function has_role(c uuid, roles member_role[]) returns boolean language sql stable security definer set search_path = public as
  $$ select exists(select 1 from campaign_members where campaign_id = c and user_id = auth.uid() and role = any(roles)) $$;
create function add_owner() returns trigger language plpgsql security definer set search_path = public as
  $$ begin insert into campaign_members values (new.id, new.owner_id, 'owner'); return new; end $$;
create trigger campaign_owner after insert on campaigns for each row execute function add_owner();
-- Só mestre aprova; edição do jogador exige nova aprovação.
create function guard_character() returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'UPDATE' and (new.owner_id <> old.owner_id or new.campaign_id <> old.campaign_id) then
    raise exception 'owner and campaign are immutable'; end if;
  if not has_role(new.campaign_id, '{owner,master}') then new.approved := false; end if;
  return new;
end $$;
create trigger character_guard before insert or update on characters for each row execute function guard_character();

alter table campaigns enable row level security;
alter table campaign_members enable row level security;
alter table characters enable row level security;
create policy c_read on campaigns for select to authenticated using (owner_id = auth.uid() or has_role(id, '{owner,master,player,observer}'));
create policy c_add on campaigns for insert to authenticated with check (owner_id = auth.uid());
create policy c_edit on campaigns for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy m_read on campaign_members for select to authenticated using (has_role(campaign_id, '{owner,master,player,observer}'));
create policy m_manage on campaign_members for all to authenticated
  using (has_role(campaign_id, '{owner}') and user_id <> auth.uid()) with check (has_role(campaign_id, '{owner}') and role <> 'owner');
create policy h_all on characters for all to authenticated
  using (has_role(campaign_id, '{owner,master}') or (owner_id = auth.uid() and has_role(campaign_id, '{player}')))
  with check (has_role(campaign_id, '{owner,master}') or (owner_id = auth.uid() and has_role(campaign_id, '{player}')));
grant select on universes to authenticated;
grant select, insert, update, delete on campaigns, campaign_members, characters to authenticated;
