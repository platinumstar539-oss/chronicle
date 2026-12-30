alter table messages add column channel text not null default 'geral' check (channel in ('geral','historia','avisos','duvidas','planejamento','offtopic'));
drop policy ms_add on messages;
create policy ms_add on messages for insert to authenticated with check (user_id = auth.uid() and
  has_role(campaign_id, case when channel = 'avisos' then '{owner,master}'::member_role[] else '{owner,master,player}'::member_role[] end));
