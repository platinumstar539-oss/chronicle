-- Register Bleach so campaign creation can satisfy campaigns.universe_id foreign key.
insert into public.universes (id, name)
values ('bleach', 'Bleach')
on conflict (id) do update set name = excluded.name;
