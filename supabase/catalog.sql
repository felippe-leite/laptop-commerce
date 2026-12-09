create table if not exists public.catalog_overrides (
  slug text primary key,
  product jsonb
);

alter table public.catalog_overrides enable row level security;

revoke all on table public.catalog_overrides from public, anon, authenticated;
grant select, insert, delete on table public.catalog_overrides to service_role;

