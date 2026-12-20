-- AlfaCommit client portal: profiles, requests, documents and private file storage.
-- Run once in the Supabase SQL editor (or with `supabase db push`).
-- Access rules: a client sees only their own rows and files; admins see everything.

-- Profiles -------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  company text not null default '',
  phone text,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

-- Create a profile for every new sign-up, from the details sent with the sign-up form.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, company, phone)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'company', ''),
    nullif(new.raw_user_meta_data ->> 'phone', '')
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Clients may edit their own name, company and phone, never their role or email.
create or replace function public.protect_profile_fields() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    new.role := old.role;
    new.email := old.email;
  end if;
  return new;
end $$;

drop trigger if exists protect_profile_fields on public.profiles;
create trigger protect_profile_fields before update on public.profiles
  for each row execute function public.protect_profile_fields();

alter table public.profiles enable row level security;
drop policy if exists "profiles: read own or admin" on public.profiles;
create policy "profiles: read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
drop policy if exists "profiles: update own or admin" on public.profiles;
create policy "profiles: update own or admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin());

-- Requests (intake submissions) ----------------------------------------------
create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  engagement_type text not null check (engagement_type in ('consulting', 'standard', 'build', 'operations')),
  title text not null check (char_length(title) between 1 and 120),
  details jsonb not null default '{}',
  estimate jsonb,
  status text not null default 'new' check (status in ('new', 'reviewing', 'proposal', 'active', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists requests_client_idx on public.requests (client_id, created_at desc);

-- Only admins change status; clients' updates keep the old status.
create or replace function public.protect_request_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    new.status := old.status;
    new.client_id := old.client_id;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists protect_request_status on public.requests;
create trigger protect_request_status before update on public.requests
  for each row execute function public.protect_request_status();

alter table public.requests enable row level security;
drop policy if exists "requests: read own or admin" on public.requests;
create policy "requests: read own or admin" on public.requests
  for select using (client_id = auth.uid() or public.is_admin());
drop policy if exists "requests: create own" on public.requests;
create policy "requests: create own" on public.requests
  for insert with check (client_id = auth.uid() and status = 'new');
drop policy if exists "requests: update own or admin" on public.requests;
create policy "requests: update own or admin" on public.requests
  for update using (client_id = auth.uid() or public.is_admin());

-- Documents (metadata; the files live in the client-docs bucket) -------------
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  request_id uuid references public.requests (id) on delete set null,
  category text not null,
  name text not null,
  size bigint not null default 0,
  mime text not null default '',
  path text not null unique,
  uploaded_by uuid not null references public.profiles (id),
  created_at timestamptz not null default now()
);
create index if not exists documents_client_idx on public.documents (client_id, created_at desc);

alter table public.documents enable row level security;
drop policy if exists "documents: read own or admin" on public.documents;
create policy "documents: read own or admin" on public.documents
  for select using (client_id = auth.uid() or public.is_admin());
drop policy if exists "documents: add own or admin" on public.documents;
create policy "documents: add own or admin" on public.documents
  for insert with check (uploaded_by = auth.uid() and (client_id = auth.uid() or public.is_admin()));
drop policy if exists "documents: delete own or admin" on public.documents;
create policy "documents: delete own or admin" on public.documents
  for delete using (client_id = auth.uid() or public.is_admin());

-- Private storage bucket. Files sit under <client_id>/... ---------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('client-docs', 'client-docs', false, 26214400)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

drop policy if exists "client-docs: read own or admin" on storage.objects;
create policy "client-docs: read own or admin" on storage.objects
  for select using (bucket_id = 'client-docs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
drop policy if exists "client-docs: upload own or admin" on storage.objects;
create policy "client-docs: upload own or admin" on storage.objects
  for insert with check (bucket_id = 'client-docs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
drop policy if exists "client-docs: delete own or admin" on storage.objects;
create policy "client-docs: delete own or admin" on storage.objects
  for delete using (bucket_id = 'client-docs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- Make yourself an admin after signing up once through the portal:
--   update public.profiles set role = 'admin' where email = 'you@alfacommit.com';
