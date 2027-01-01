create table if not exists public.chronicle_admin_activity (
 id bigint generated always as identity primary key,
 actor_id uuid references auth.users(id) on delete set null,
 target_user_id uuid references auth.users(id) on delete set null,
 action text not null,
 details jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
alter table public.chronicle_admin_activity enable row level security;
revoke all on public.chronicle_admin_activity from anon,authenticated;
create or replace function public.admin_set_user_ban(target uuid,should_ban boolean)
returns boolean language plpgsql security definer set search_path=public,auth as $$
begin
 if not public.is_admin() or target is null or target=auth.uid() then raise exception 'not allowed'; end if;
 update auth.users set banned_until=case when should_ban then now()+interval '100 years' else null end where id=target;
 if not found then return false; end if;
 insert into public.chronicle_admin_activity(actor_id,target_user_id,action,details) values(auth.uid(),target,case when should_ban then 'account_suspended' else 'account_reactivated' end,'{}'::jsonb);
 return true;
end $$;
revoke all on function public.admin_set_user_ban(uuid,boolean) from public;
grant execute on function public.admin_set_user_ban(uuid,boolean) to authenticated;
create or replace function public.admin_set_account_role(target uuid,new_role text)
returns boolean language plpgsql security definer set search_path=public,auth as $$
begin
 if not public.is_admin() or target is null or new_role not in ('player','master') or target=auth.uid() then raise exception 'not allowed'; end if;
 insert into public.chronicle_account_roles(user_id,role,updated_at,updated_by) values(target,new_role,now(),auth.uid())
 on conflict(user_id) do update set role=excluded.role,updated_at=now(),updated_by=auth.uid();
 update public.campaign_members set role=new_role::public.member_role where user_id=target and role <> 'owner';
 insert into public.chronicle_admin_activity(actor_id,target_user_id,action,details) values(auth.uid(),target,'account_role_changed',jsonb_build_object('role',new_role));
 return true;
end $$;
revoke all on function public.admin_set_account_role(uuid,text) from public;
grant execute on function public.admin_set_account_role(uuid,text) to authenticated;
create or replace function public.admin_list_activity()
returns table(id bigint,actor_email text,target_email text,action text,details jsonb,created_at timestamptz)
language sql stable security definer set search_path=public,auth as $$
 select a.id,actor.email::text,target.email::text,a.action,a.details,a.created_at
 from public.chronicle_admin_activity a left join auth.users actor on actor.id=a.actor_id left join auth.users target on target.id=a.target_user_id
 where public.is_admin() order by a.created_at desc limit 100
$$;
revoke all on function public.admin_list_activity() from public;
grant execute on function public.admin_list_activity() to authenticated;