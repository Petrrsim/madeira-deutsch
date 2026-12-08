-- InselDeutsch's isolated table in the Other Supabase project. Applied in migration insel_deutsch_private_progress.
create table public.insel_deutsch_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision >= 1),
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 2000000)
);
alter table public.insel_deutsch_progress enable row level security;
revoke all on public.insel_deutsch_progress from public, anon, authenticated;
grant select, insert, update on public.insel_deutsch_progress to authenticated;
create policy insel_deutsch_read_own on public.insel_deutsch_progress for select to authenticated
  using ((select auth.uid()) = user_id);
create policy insel_deutsch_insert_own on public.insel_deutsch_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy insel_deutsch_update_own on public.insel_deutsch_progress for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
