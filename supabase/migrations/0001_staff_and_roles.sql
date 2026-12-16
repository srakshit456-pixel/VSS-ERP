-- VSS ERP, module 1: staff logins and roles.
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.

-- The five roles from the Blueprint.
create type public.app_role as enum (
  'director',
  'gm',
  'accountant',
  'head_pm',
  'site_manager'
);

-- One row per staff member, linked to their Supabase login.
create table public.staff (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null check (length(trim(full_name)) > 0),
  email       text not null unique,
  phone       text,
  role        public.app_role not null,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  uuid references auth.users (id)
);

comment on table public.staff is 'VSS staff and their ERP role. Directors manage this list.';

-- Keep updated_at / updated_by current on every change.
create or replace function public.touch_staff()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;

create trigger staff_touch
before update on public.staff
for each row execute function public.touch_staff();

-- Helpers used by security rules. SECURITY DEFINER so they can read staff
-- without tripping the staff table's own rules (avoids recursion).
create or replace function public.my_role()
returns public.app_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.staff where id = auth.uid() and active
$$;

create or replace function public.is_active_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.staff where id = auth.uid() and active)
$$;

create or replace function public.is_director()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.my_role() = 'director', false)
$$;

revoke execute on function public.my_role(), public.is_active_staff(), public.is_director() from public, anon;
grant execute on function public.my_role(), public.is_active_staff(), public.is_director() to authenticated;

-- Security rules: nobody outside the staff list sees anything.
alter table public.staff enable row level security;

-- Active staff can see the staff list (names are needed to assign jobs).
-- Anyone logged in can always see their own row, so a deactivated person
-- gets a clear "account inactive" message instead of a blank screen.
create policy "staff can read staff list"
on public.staff for select
to authenticated
using (public.is_active_staff() or id = auth.uid());

-- Only directors add, change or remove staff.
create policy "directors insert staff"
on public.staff for insert
to authenticated
with check (public.is_director());

create policy "directors update staff"
on public.staff for update
to authenticated
using (public.is_director())
with check (public.is_director());

create policy "directors delete staff"
on public.staff for delete
to authenticated
using (public.is_director());

-- A director cannot remove their own director role or deactivate themselves,
-- so the company can never lock itself out.
create or replace function public.protect_self()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.id = auth.uid() and (new.role <> 'director' or not new.active) then
    raise exception 'You cannot remove your own director access. Ask the other director.';
  end if;
  return new;
end;
$$;

create trigger staff_protect_self
before update on public.staff
for each row execute function public.protect_self();
