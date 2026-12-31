-- Allow a player to remove only images attached to their own character.
drop policy if exists "campaign members delete character images" on storage.objects;
create policy "campaign members delete own character images" on storage.objects
for delete to authenticated using (
 bucket_id='chronicle-characters'
 and case
  when split_part(name,'/',1) ~* '^[0-9a-f-]{36}$' and split_part(name,'/',2) ~* '^[0-9a-f-]{36}$'
  then can_upload_character_image(split_part(name,'/',1)::uuid,split_part(name,'/',2)::uuid)
  else false
 end
);