alter table characters add column progress jsonb not null default '{}';
alter table vital_instruments add column gm jsonb not null default '{}';
-- Campos do mestre: mudanças de jogadores são ignoradas.
create function guard_progress() returns trigger language plpgsql set search_path = public as $$
begin
  if not has_role(new.campaign_id, '{owner,master}') then
    if tg_op = 'UPDATE' then new.progress := old.progress; else new.progress := '{}'; end if;
  end if;
  return new;
end $$;
create trigger character_progress before insert or update on characters for each row execute function guard_progress();
create function guard_gm() returns trigger language plpgsql set search_path = public as $$
begin
  if not has_role((select campaign_id from characters where id = new.character_id), '{owner,master}') then
    if tg_op = 'UPDATE' then new.gm := old.gm; else new.gm := '{}'; end if;
  end if;
  return new;
end $$;
create trigger instrument_gm before insert or update on vital_instruments for each row execute function guard_gm();
