create table public.universes (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now()
);
alter table public.universes enable row level security;
-- Only signed-in users read; no write policy, so clients cannot write.
create policy "authenticated read" on public.universes for select to authenticated using (true);
insert into public.universes (id, name) values ('gachiakuta', 'Gachiakuta');
