create or replace function public.chronicle_log_auth_login()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 if to_jsonb(new)->>'last_sign_in_at' is distinct from to_jsonb(old)->>'last_sign_in_at' then
  insert into public.chronicle_admin_activity(actor_id,target_user_id,action,details) values(new.id,new.id,'account_login','{}'::jsonb);
 end if;
 return new;
exception when others then return new;
end $$;
drop trigger if exists chronicle_log_auth_login on auth.users;
create trigger chronicle_log_auth_login after update on auth.users for each row execute function public.chronicle_log_auth_login();
create or replace function public.admin_remove_member(c uuid,target uuid)
returns boolean language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() or target is null or c is null then raise exception 'not allowed'; end if;
 delete from public.campaign_members where campaign_id=c and user_id=target and role <> 'owner';
 if found then insert into public.chronicle_admin_activity(actor_id,target_user_id,action,details) values(auth.uid(),target,'campaign_member_removed',jsonb_build_object('campaign_id',c)); return true; end if;
 return false;
end $$;
revoke all on function public.admin_remove_member(uuid,uuid) from public;
grant execute on function public.admin_remove_member(uuid,uuid) to authenticated;
create or replace function public.admin_set_member_role(c uuid,target uuid,new_role public.member_role)
returns boolean language plpgsql security definer set search_path=public as $$
begin
 if not public.is_admin() or new_role='owner' or target is null or c is null then raise exception 'not allowed'; end if;
 update public.campaign_members set role=new_role where campaign_id=c and user_id=target and role <> 'owner';
 if found then insert into public.chronicle_admin_activity(actor_id,target_user_id,action,details) values(auth.uid(),target,'campaign_role_changed',jsonb_build_object('campaign_id',c,'role',new_role)); return true; end if;
 return false;
end $$;
revoke all on function public.admin_set_member_role(uuid,uuid,public.member_role) from public;
grant execute on function public.admin_set_member_role(uuid,uuid,public.member_role) to authenticated;
create or replace function public.admin_review_campaign_request(request_id uuid,decision text)
returns boolean language plpgsql security definer set search_path=public as $$
declare r public.campaign_join_requests%rowtype; account_role text;
begin
 if not public.is_admin() then raise exception 'not allowed'; end if;
 if decision not in ('approved','rejected') then raise exception 'invalid decision'; end if;
 select * into r from public.campaign_join_requests where id=request_id for update;
 if not found or r.status <> 'pending' then return false; end if;
 if decision='approved' then select role into account_role from public.chronicle_account_roles where user_id=r.user_id; insert into public.campaign_members(campaign_id,user_id,role) values(r.campaign_id,r.user_id,coalesce(account_role,'player')::public.member_role) on conflict(campaign_id,user_id) do nothing; end if;
 update public.campaign_join_requests set status=decision,reviewed_at=now(),reviewed_by=auth.uid() where id=request_id;
 insert into public.chronicle_admin_activity(actor_id,target_user_id,action,details) values(auth.uid(),r.user_id,case when decision='approved' then 'campaign_join_approved' else 'campaign_join_rejected' end,jsonb_build_object('campaign_id',r.campaign_id));
 return true;
end $$;
revoke all on function public.admin_review_campaign_request(uuid,text) from public;
grant execute on function public.admin_review_campaign_request(uuid,text) to authenticated;