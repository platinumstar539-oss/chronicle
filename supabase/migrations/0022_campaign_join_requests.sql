-- Solicitações de participação em campanhas, com aprovação exclusiva do administrador.
create table if not exists public.campaign_join_requests (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  unique (campaign_id,user_id)
);
alter table public.campaign_join_requests enable row level security;
create policy campaign_join_requests_read_own on public.campaign_join_requests
 for select to authenticated using (user_id=auth.uid() or public.is_admin());
create policy campaign_join_requests_insert_own on public.campaign_join_requests
 for insert to authenticated with check (user_id=auth.uid() and status='pending' and reviewed_at is null and reviewed_by is null);
create policy campaign_join_requests_admin_update on public.campaign_join_requests
 for update to authenticated using (public.is_admin()) with check (public.is_admin());
grant select,insert,update on public.campaign_join_requests to authenticated;

create or replace function public.my_campaign_memberships()
returns table(campaign_id uuid,role public.member_role)
language sql stable security definer set search_path=public as $$
 select m.campaign_id,m.role from public.campaign_members m where m.user_id=auth.uid()
$$;
revoke all on function public.my_campaign_memberships() from public;
grant execute on function public.my_campaign_memberships() to authenticated;

create or replace function public.my_campaign_join_requests()
returns table(campaign_id uuid,status text)
language sql stable security definer set search_path=public as $$
 select r.campaign_id,r.status from public.campaign_join_requests r where r.user_id=auth.uid()
$$;
revoke all on function public.my_campaign_join_requests() from public;
grant execute on function public.my_campaign_join_requests() to authenticated;

create or replace function public.admin_review_campaign_request(request_id uuid,decision text)
returns boolean language plpgsql security definer set search_path=public as $$
declare r public.campaign_join_requests%rowtype;
begin
 if not public.is_admin() then raise exception 'not allowed'; end if;
 if decision not in ('approved','rejected') then raise exception 'invalid decision'; end if;
 select * into r from public.campaign_join_requests where id=request_id for update;
 if not found or r.status <> 'pending' then return false; end if;
 if decision='approved' then
   insert into public.campaign_members(campaign_id,user_id,role)
   values(r.campaign_id,r.user_id,'player') on conflict(campaign_id,user_id) do nothing;
 end if;
 update public.campaign_join_requests set status=decision,reviewed_at=now(),reviewed_by=auth.uid() where id=request_id;
 return true;
end $$;
revoke all on function public.admin_review_campaign_request(uuid,text) from public;
grant execute on function public.admin_review_campaign_request(uuid,text) to authenticated;

create or replace function public.admin_list_campaign_join_requests()
returns table(id uuid,campaign_id uuid,campaign_name text,user_id uuid,email text,display_name text,created_at timestamptz)
language sql stable security definer set search_path=public as $$
 select r.id,r.campaign_id,c.name,r.user_id,u.email,
   coalesce(nullif(u.raw_user_meta_data->>'name',''),nullif(u.raw_user_meta_data->>'full_name',''),split_part(coalesce(u.email,'Participante'),'@',1)),
   r.created_at
 from public.campaign_join_requests r
 join public.campaigns c on c.id=r.campaign_id
 join auth.users u on u.id=r.user_id
 where r.status='pending' and public.is_admin()
 order by r.created_at asc
$$;
revoke all on function public.admin_list_campaign_join_requests() from public;
grant execute on function public.admin_list_campaign_join_requests() to authenticated;
