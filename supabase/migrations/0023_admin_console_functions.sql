-- Funções de leitura e gestão usadas pela página /administracao.
-- A autorização continua centralizada em public.is_admin().
create or replace function public.admin_list_users()
returns table(
 user_id uuid,
 email text,
 display_name text,
 created_at timestamptz,
 last_sign_in_at timestamptz,
 banned_until timestamptz,
 campaign_memberships jsonb
)
language sql stable security definer set search_path=public,auth as $$
 select u.id,u.email::text,
   coalesce(nullif(u.raw_user_meta_data->>'name',''),nullif(u.raw_user_meta_data->>'full_name',''),split_part(coalesce(u.email,'Participante'),'@',1)),
   nullif(to_jsonb(u)->>'created_at','')::timestamptz,
   nullif(to_jsonb(u)->>'last_sign_in_at','')::timestamptz,
   nullif(to_jsonb(u)->>'banned_until','')::timestamptz,
   coalesce((
     select jsonb_agg(jsonb_build_object(
       'campaign_id',m.campaign_id,
       'campaign_name',c.name,
       'universe_id',c.universe_id,
       'role',m.role
     ) order by c.name)
     from public.campaign_members m
     join public.campaigns c on c.id=m.campaign_id
     where m.user_id=u.id
   ),'[]'::jsonb)
 from auth.users u
 where public.is_admin()
 order by nullif(to_jsonb(u)->>'created_at','')::timestamptz desc
$$;
revoke all on function public.admin_list_users() from public;
grant execute on function public.admin_list_users() to authenticated;

create or replace function public.admin_set_member_role(c uuid,target uuid,new_role public.member_role)
returns boolean language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() or new_role='owner' or target is null or c is null then
   raise exception 'not allowed';
 end if;
 update public.campaign_members set role=new_role
 where campaign_id=c and user_id=target and role <> 'owner';
 return found;
end $$;
revoke all on function public.admin_set_member_role(uuid,uuid,public.member_role) from public;
grant execute on function public.admin_set_member_role(uuid,uuid,public.member_role) to authenticated;

create or replace function public.admin_remove_member(c uuid,target uuid)
returns boolean language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() or target is null or c is null then
   raise exception 'not allowed';
 end if;
 delete from public.campaign_members
 where campaign_id=c and user_id=target and role <> 'owner';
 return found;
end $$;
revoke all on function public.admin_remove_member(uuid,uuid) from public;
grant execute on function public.admin_remove_member(uuid,uuid) to authenticated;
