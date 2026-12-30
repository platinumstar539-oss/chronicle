alter table campaigns add column theme text not null default 'vermelho';
create policy c_del on campaigns for delete to authenticated using (owner_id = auth.uid());
create function campaign_players(c uuid) returns table(id uuid, email text) language sql stable security definer set search_path = public as
  $$ select u.id, u.email::text from campaign_members m join auth.users u on u.id = m.user_id where m.campaign_id = c and m.role <> 'owner' and has_role(c,'{owner}') $$;
revoke execute on function campaign_players(uuid) from public;
grant execute on function campaign_players(uuid) to authenticated;
