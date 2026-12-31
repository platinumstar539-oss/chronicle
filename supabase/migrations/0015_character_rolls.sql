create or replace function roll_dice_for_character(c uuid, sides int, modifier int, who text, character_id_input uuid)
returns void language plpgsql security definer set search_path=public as $$
declare d int;
begin
 if not has_role(c,'{owner,master,player}') or sides not in (4,6,8,10,12,20,100) then raise exception 'not allowed'; end if;
 if character_id_input is not null and not exists(
   select 1 from characters ch where ch.id=character_id_input and ch.campaign_id=c
    and (ch.owner_id=auth.uid() or has_role(c,'{owner,master}'))
 ) then raise exception 'character not allowed'; end if;
 d:=1+floor(random()*sides);
 insert into rolls(campaign_id,user_id,character_id,result)
 values(c,auth.uid(),character_id_input,format('%s: d%s (%s) %s %s = %s',left(who,60),sides,d,case when modifier<0 then '-' else '+' end,abs(modifier),d+modifier));
end $$;
revoke all on function roll_dice_for_character(uuid,int,int,text,uuid) from public;
grant execute on function roll_dice_for_character(uuid,int,int,text,uuid) to authenticated;
