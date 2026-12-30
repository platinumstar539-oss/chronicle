create table combatants (id uuid primary key default gen_random_uuid(), campaign_id uuid not null references campaigns on delete cascade,
  name text not null, hp int not null, max_hp int not null, defense int not null default 10, initiative int not null, conditions text not null default '', turn boolean not null default false);
create table combat_state (campaign_id uuid primary key references campaigns on delete cascade, round int not null default 1);
create table messages (id bigint generated always as identity primary key, campaign_id uuid not null references campaigns on delete cascade,
  user_id uuid not null default auth.uid(), author text not null default '', body text not null check (length(body) between 1 and 1000));
alter table combatants enable row level security; alter table combat_state enable row level security; alter table messages enable row level security;
create policy cb_read on combatants for select to authenticated using (has_role(campaign_id,'{owner,master,player,observer}'));
create policy cb_gm on combatants for all to authenticated using (has_role(campaign_id,'{owner,master}')) with check (has_role(campaign_id,'{owner,master}'));
create policy cs_read on combat_state for select to authenticated using (has_role(campaign_id,'{owner,master,player,observer}'));
create policy cs_gm on combat_state for all to authenticated using (has_role(campaign_id,'{owner,master}')) with check (has_role(campaign_id,'{owner,master}'));
create policy ms_read on messages for select to authenticated using (has_role(campaign_id,'{owner,master,player,observer}'));
create policy ms_add on messages for insert to authenticated with check (user_id = auth.uid() and has_role(campaign_id,'{owner,master,player}'));
grant select, insert, update, delete on combatants, combat_state to authenticated;
grant select, insert on messages to authenticated;
create function set_author() returns trigger language plpgsql security definer set search_path = public as
  $$ begin new.author := (select split_part(email,'@',1) from auth.users where id = new.user_id); return new; end $$;
create trigger message_author before insert on messages for each row execute function set_author();
alter table entries drop constraint entries_kind_check;
alter table entries add constraint entries_kind_check check (kind in ('missao','diario','npc','item','evento'));
