create table app_admins (user_id uuid primary key references auth.users on delete cascade);
alter table app_admins enable row level security;
create table invitations (code text primary key default replace(gen_random_uuid()::text,'-',''),
  expires_at timestamptz not null default now() + interval '7 days', used_at timestamptz, used_by_email text);
alter table invitations enable row level security;
create function is_admin() returns boolean language sql stable security definer set search_path = public as
  $$ select exists(select 1 from app_admins where user_id = auth.uid()) $$;
create policy i_admin on invitations for all to authenticated using (is_admin()) with check (is_admin());
grant select, insert, delete on invitations to authenticated;
-- Sem convite válido, nenhuma conta é criada (mesmo chamando a API direto).
create function consume_invite() returns trigger language plpgsql security definer set search_path = public as $$
begin
  update invitations set used_at = now(), used_by_email = new.email
   where code = new.raw_user_meta_data->>'invite' and used_at is null and expires_at > now();
  if not found then raise exception 'invalid invite'; end if;
  return new;
end $$;
create trigger require_invite before insert on auth.users for each row execute function consume_invite();
