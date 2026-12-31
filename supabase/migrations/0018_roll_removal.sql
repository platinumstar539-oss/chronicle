-- Permite apagar somente a própria rolagem; mestres e proprietário podem moderar o histórico.
grant delete on rolls to authenticated;
create policy rolls_delete_own_or_gm on rolls for delete to authenticated
using (user_id = auth.uid() or has_role(campaign_id,'{owner,master}'));
