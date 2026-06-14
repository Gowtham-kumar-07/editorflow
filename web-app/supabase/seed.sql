-- ============================================================
-- Seed: roles
-- Inserts the five canonical EditorFlow roles.
-- Run once after applying migration 001_foundation.
-- Safe to re-run — uses ON CONFLICT DO NOTHING.
-- ============================================================

insert into public.roles (name, description) values
  (
    'admin',
    'Full access to all modules including team management, clients, projects, invoices, and payments.'
  ),
  (
    'project_manager',
    'Can manage clients, projects, invoices, and payments. Cannot manage team members or roles.'
  ),
  (
    'editor',
    'Access limited to projects they are assigned to. Cannot view clients, invoices, or payments.'
  ),
  (
    'videographer',
    'Access limited to projects they are assigned to. Cannot view clients, invoices, or payments.'
  ),
  (
    'designer',
    'Access limited to projects they are assigned to. Cannot view clients, invoices, or payments.'
  )
on conflict (name) do nothing;
