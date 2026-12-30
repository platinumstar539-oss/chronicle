create table tokens (id uuid primary key default gen_random_uuid(), campaign_id uuid not null references campaigns on delete cascade,
  owner_id uuid not null default auth.uid(), name text not null, x real not null default 50 check (x between 0 and 100), y real not null default 50 check (y between 0 and 100));
create table rolls (id bigint generated always as identity primary key, campaign_id uuid not null references campaigns on delete cascade, result text not null);
create table entries (id uuid primary key default gen_random_uuid(), campaign_id uuid not null references campaigns on delete cascade,
  kind text not null check (kind in ('missao','diario')), title text not null, body text not null default '', secret boolean not null default false, created_at timestamptz not null default now());
alter table tokens enable row level security; alter table rolls enable row level security; alter table entries enable row level security;
create policy tk_read on tokens for select to authenticated using (has_role(campaign_id,'{owner,master,player,observer}'));
create policy tk_write on tokens for all to authenticated
  using (has_role(campaign_id,'{owner,master}') or (owner_id = auth.uid() and has_role(campaign_id,'{player}')))
  with check (has_role(campaign_id,'{owner,master}') or (owner_id = auth.uid() and has_role(campaign_id,'{player}')));
create policy r_read on rolls for select to authenticated using (has_role(campaign_id,'{owner,master,player,observer}'));
create policy e_read on entries for select to authenticated using (has_role(campaign_id,'{owner,master}') or (not secret and has_role(campaign_id,'{player,observer}')));
create policy e_write on entries for all to authenticated using (has_role(campaign_id,'{owner,master}')) with check (has_role(campaign_id,'{owner,master}'));
grant select, insert, update, delete on tokens, entries to authenticated;
grant select on rolls to authenticated;
-- O dado é sorteado no banco; ninguém grava resultado direto.
create function roll_dice(c uuid, sides int, modifier int, who text) returns void language plpgsql security definer set search_path = public as $$
declare d int;
begin
  if not has_role(c,'{owner,master,player}') or sides not in (4,6,8,10,12,20,100) then raise exception 'not allowed'; end if;
  d := 1 + floor(random() * sides);
  insert into rolls(campaign_id, result) values (c, format('%s: d%s (%s) %s %s = %s', left(who,60), sides, d, case when modifier < 0 then '-' else '+' end, abs(modifier), d + modifier));
end $$;
revoke execute on function roll_dice(uuid,int,int,text) from public;
grant execute on function roll_dice(uuid,int,int,text) to authenticated;
