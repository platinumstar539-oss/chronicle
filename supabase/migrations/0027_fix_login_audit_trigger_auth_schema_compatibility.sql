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