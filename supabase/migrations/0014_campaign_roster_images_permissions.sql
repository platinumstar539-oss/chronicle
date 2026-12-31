-- Roster, papéis de campanha e retratos de personagens.
insert into public.universes(id,name) values ('hunter-x-hunter','Hunter × Hunter') on conflict (id) do nothing;
alter table characters add column if not exists image_url text;
alter table rolls add column if not exists user_id uuid references auth.users on delete set null default auth.uid();
alter table rolls add column if not exists character_id uuid references characters on delete set null;
alter table rolls add column if not exists created_at timestamptz not null default now();
create or replace function campaign_roster(c uuid)
returns table(user_id uuid, display_name text, role member_role, character_names text[])
language sql stable security definer set search_path=public as $$
 select m.user_id,coalesce(nullif(u.raw_user_meta_data->>'name',''),nullif(u.raw_user_meta_data->>'full_name',''),split_part(coalesce(u.email,'Participante'),'@',1)),m.role,
 coalesce(array_agg(ch.name order by ch.name) filter(where ch.id is not null),'{}'::text[])
 from campaign_members m join auth.users u on u.id=m.user_id
 left join characters ch on ch.campaign_id=m.campaign_id and ch.owner_id=m.user_id
 where m.campaign_id=c and has_role(c,'{owner,master,player,observer}')
 group by m.user_id,u.raw_user_meta_data,u.email,m.role
 order by case m.role when 'owner' then 0 when 'master' then 1 when 'player' then 2 else 3 end,display_name
$$;
revoke all on function campaign_roster(uuid) from public;
grant execute on function campaign_roster(uuid) to authenticated;
create or replace function set_campaign_member_role(c uuid,target uuid,new_role member_role)
returns boolean language plpgsql security definer set search_path=public as $$
begin
 if not has_role(c,'{owner}') or target=auth.uid() or new_role='owner' then raise exception 'not allowed'; end if;
 update campaign_members set role=new_role where campaign_id=c and user_id=target;
 return found;
end $$;
revoke all on function set_campaign_member_role(uuid,uuid,member_role) from public;
grant execute on function set_campaign_member_role(uuid,uuid,member_role) to authenticated;
create or replace function can_upload_character_image(c uuid,ch uuid)
returns boolean language sql stable security definer set search_path=public as $
 select exists(select 1 from characters x where x.id=ch and x.campaign_id=c
   and (has_role(c,'{owner,master}') or (x.owner_id=auth.uid() and has_role(c,'{player}'))))
$;
revoke all on function can_upload_character_image(uuid,uuid) from public;
grant execute on function can_upload_character_image(uuid,uuid) to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('chronicle-characters','chronicle-characters',true,5242880,array['image/png','image/jpeg','image/webp'])
on conflict(id) do nothing;
create policy "campaign members upload character images" on storage.objects for insert to authenticated
with check(bucket_id='chronicle-characters' and case when split_part(name,'/',1) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and case when split_part(name,'/',1) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and case when split_part(name,'/',1) ~* '^[0-9a-f-]{36}
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end)
with check(bucket_id='chronicle-characters' and case when split_part(name,'/',1) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end)
with check(bucket_id='chronicle-characters' and case when split_part(name,'/',1) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then has_role(split_part(name,'/',1)::uuid,'{owner,master}') else false end);
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end)
with check(bucket_id='chronicle-characters' and case when split_part(name,'/',1) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 and split_part(name,'/',2) ~* '^[0-9a-f-]{36}
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
 then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid) else false end);
create policy "campaign members update character images" on storage.objects for update to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'))
with check(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master,player}'));
create policy "campaign members delete character images" on storage.objects for delete to authenticated
using(bucket_id='chronicle-characters' and has_role(split_part(name,'/',1)::uuid,'{owner,master}'));
