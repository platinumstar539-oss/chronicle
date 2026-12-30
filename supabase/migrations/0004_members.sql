-- Só o dono adiciona, pelo e-mail de uma conta que já existe.
create function add_member(c uuid, member_email text) returns boolean language plpgsql security definer set search_path = public as $$
declare u uuid;
begin
  if not has_role(c, '{owner}') then raise exception 'not allowed'; end if;
  select id into u from auth.users where lower(email) = lower(trim(member_email));
  if u is null then return false; end if;
  insert into campaign_members values (c, u, 'player') on conflict do nothing;
  return true;
end $$;
revoke execute on function add_member(uuid, text) from public;
grant execute on function add_member(uuid, text) to authenticated;
