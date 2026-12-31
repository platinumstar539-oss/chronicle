-- Register Hunter x Hunter in the universe catalog so campaign creation can use its existing option.
insert into public.universes (id, name)
values ('hunter-x-hunter', 'Hunter × Hunter')
on conflict (id) do update set name = excluded.name;
