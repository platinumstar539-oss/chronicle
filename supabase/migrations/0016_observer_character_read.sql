-- Observadores podem consultar fichas, mas não alterá-las.
create policy characters_observer_read on characters for select to authenticated
using (has_role(campaign_id,'{observer}'));
