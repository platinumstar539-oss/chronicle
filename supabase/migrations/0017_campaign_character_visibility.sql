-- Todos os integrantes podem consultar as fichas da própria campanha.
-- A política h_all continua restringindo INSERT/UPDATE/DELETE a mestre ou dono da ficha.
create policy characters_campaign_member_read on characters for select to authenticated
using (has_role(campaign_id,'{owner,master,player,observer}'));
