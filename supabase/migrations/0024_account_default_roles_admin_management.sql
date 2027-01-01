-- Papel padrão da conta Chronicle, administrável apenas pelo proprietário.
create table if not exists public.chronicle_account_roles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null default 'player' check (role in ('player','master')),
 updated_at timestamptz not null default now(),
 updated_by uuid references auth.users(id) on delete set null
);
alter table public.chronicle_account_roles enable row level security;
revoke all on public.chronicle_account_roles from anon, authenticated;

create or replace function public.admin_set_account_role(target uuid,new_role text)
returns boolean language plpgsql security definer set search_path=public,auth as $$
begin
 if not public.is_admin() or target is null or new_role not in ('player','master') or target=auth.uid() then raise exception 'not allowed'; end if;
 insert into public.chronicle_account_roles(user_id,role,updated_at,updated_by)
 values(target,new_role,now(),auth.uid())
 on conflict(user_id) do update set role=excluded.role,updated_at=now(),updated_by=auth.uid();
 update public.campaign_members set role=new_role::public.member_role where user_id=target and role <> 'owner';
 return true;
end $$;
revoke all on function public.admin_set_account_role(uuid,text) from public;
grant execute on function public.admin_set_account_role(uuid,text) to authenticated;

drop function if exists public.admin_list_users();
create function public.admin_list_users()
returns table(user_id uuid,email text,display_name text,created_at timestamptz,last_sign_in_at timestamptz,banned_until timestamptz,account_role text,campaign_memberships jsonb)
language sql stable security definer set search_path=public,auth as $$
 select u.id,u.email::text,
 coalesce(nullif(u.raw_user_meta_data->>'name',''),nullif(u.raw_user_meta_data->>'full_name',''),split_part(coalesce(u.email,'Participante'),'@',1)),
 nullif(to_jsonb(u)->>'created_at','')::timestamptz,
 nullif(to_jsonb(u)->>'last_sign_in_at','')::timestamptz,
 nullif(to_jsonb(u)->>'banned_until','')::timestamptz,
 coalesce(ar.role,'player'),
 coalesce((select jsonb_agg(jsonb_build_object('campaign_id',m.campaign_id,'campaign_name',c.name,'universe_id',c.universe_id,'role',m.role) order by c.name) from public.campaign_members m join public.campaigns c on c.id=m.campaign_id where m.user_id=u.id),'[]'::jsonb)
 from auth.users u left join public.chronicle_account_roles ar on ar.user_id=u.id
 where public.is_admin() order by nullif(to_jsonb(u)->>'created_at','')::timestamptz desc
$$;
revoke all on function public.admin_list_users() from public;
grant execute on function public.admin_list_users() to authenticated;

create or replace function public.add_member(c uuid,member_email text)
returns boolean language plpgsql security definer set search_path=public,auth as $$
declare u uuid; account_role text;
begin
 if not public.has_role(c,'{owner}') then raise exception 'not allowed'; end if;
 select id into u from auth.users where lower(email)=lower(trim(member_email));
 if u is null then return false; end if;
 select role into account_role from public.chronicle_account_roles where user_id=u;
 insert into public.campaign_members(campaign_id,user_id,role) values(c,u,coalesce(account_role,'player')::public.member_role)
 on conflict(campaign_id,user_id) do update set role=excluded.role where campaign_members.role <> 'owner';
 return true;
end $$;
revoke all on function public.add_member(uuid,text) from public;
grant execute on function public.add_member(uuid,text) to authenticated;

create or replace function public.admin_review_campaign_request(request_id uuid,decision text)
returns boolean language plpgsql security definer set search_path=public as $$
declare r public.campaign_join_requests%rowtype; account_role text;
begin
 if not public.is_admin() then raise exception 'not allowed'; end if;
 if decision not in ('approved','rejected') then raise exception 'invalid decision'; end if;
 select * into r from public.campaign_join_requests where id=request_id for update;
 if not found or r.status <> 'pending' then return false; end if;
 if decision='approved' then
  select role into account_role from public.chronicle_account_roles where user_id=r.user_id;
  insert into public.campaign_members(campaign_id,user_id,role) values(r.campaign_id,r.user_id,coalesce(account_role,'player')::public.member_role) on conflict(campaign_id,user_id) do nothing;
 end if;
 update public.campaign_join_requests set status=decision,reviewed_at=now(),reviewed_by=auth.uid() where id=request_id;
 return true;
end $$;
revoke all on function public.admin_review_campaign_request(uuid,text) from public;
grant execute on function public.admin_review_campaign_request(uuid,text) to authenticated;
