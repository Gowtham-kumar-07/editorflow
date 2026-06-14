-- ============================================================
-- Migration: 001_foundation
-- Description: Creates the profiles and roles tables.
--              Establishes RLS policies for all tables.
--              Sprint 0 — Foundation.
-- ============================================================

-- ------------------------------------------------------------
-- Enable pgcrypto for gen_random_uuid() (Supabase has this
-- available by default, but we declare it explicitly for clarity)
-- ------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- ENUM: role_slug
-- Single source of truth for valid role names.
-- Matches PROJECT_RULES.md exactly.
-- ------------------------------------------------------------
create type public.role_slug as enum (
  'admin',
  'project_manager',
  'editor',
  'videographer',
  'designer'
);

-- ------------------------------------------------------------
-- TABLE: roles
-- Lookup table for the five EditorFlow roles.
-- Seeded once; not user-editable.
-- ------------------------------------------------------------
create table public.roles (
  id          uuid primary key default gen_random_uuid(),
  name        public.role_slug not null unique,
  description text             not null default '',
  created_at  timestamptz      not null default now(),
  updated_at  timestamptz      not null default now()
);

comment on table public.roles is
  'Lookup table for EditorFlow roles. Seeded at setup; not modified at runtime.';

-- ------------------------------------------------------------
-- TABLE: profiles
-- One row per Supabase Auth user.
-- Created automatically via trigger on auth.users insert.
-- role_id references roles — null until assigned by Admin.
-- ------------------------------------------------------------
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text,
  avatar_url  text,
  role_id     uuid references public.roles(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.profiles is
  'Extended user profile. One row per auth.users entry.';

-- ------------------------------------------------------------
-- INDEX: profiles.role_id
-- Speeds up the join used in getProfile().
-- ------------------------------------------------------------
create index idx_profiles_role_id on public.profiles(role_id);

-- ------------------------------------------------------------
-- FUNCTION + TRIGGER: auto-create profile on user sign-up
-- Inserts a bare profile row when a new auth.users row is created.
-- full_name is pulled from raw_user_meta_data if supplied.
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ------------------------------------------------------------
-- FUNCTION: update updated_at timestamp automatically
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

create trigger set_roles_updated_at
  before update on public.roles
  for each row
  execute function public.set_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.roles    enable row level security;
alter table public.profiles enable row level security;

-- ------------------------------------------------------------
-- HELPER FUNCTION: get the role slug of the calling user
-- Used inside RLS policies to avoid repeated subqueries.
-- security definer so it runs as the table owner, not the caller.
-- ------------------------------------------------------------
create or replace function public.get_my_role()
returns public.role_slug
language sql
stable
security definer
set search_path = public
as $$
  select r.name
  from   public.profiles p
  join   public.roles    r on r.id = p.role_id
  where  p.id = auth.uid()
  limit  1;
$$;

-- ------------------------------------------------------------
-- RLS POLICIES: roles
-- Roles are read-only reference data — anyone authenticated can
-- read them; only the service role (server) can mutate.
-- ------------------------------------------------------------
create policy "roles: authenticated users can read"
  on public.roles
  for select
  to authenticated
  using (true);

-- ------------------------------------------------------------
-- RLS POLICIES: profiles
-- ------------------------------------------------------------

-- Every authenticated user can read their own profile.
create policy "profiles: users can read own profile"
  on public.profiles
  for select
  to authenticated
  using (id = auth.uid());

-- Admins can read all profiles (needed for Team Management page).
create policy "profiles: admins can read all profiles"
  on public.profiles
  for select
  to authenticated
  using (public.get_my_role() = 'admin');

-- Users can update their own profile (name, avatar).
create policy "profiles: users can update own profile"
  on public.profiles
  for update
  to authenticated
  using  (id = auth.uid())
  with check (id = auth.uid());

-- Only admins can update another user's profile (e.g. assign role).
create policy "profiles: admins can update any profile"
  on public.profiles
  for update
  to authenticated
  using  (public.get_my_role() = 'admin')
  with check (public.get_my_role() = 'admin');

-- Insert is handled by the trigger (service role / definer context).
-- No direct INSERT policy needed for authenticated users.
