-- Run this in the Supabase SQL editor once per project.

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text not null,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;
alter table public.messages enable row level security;

-- Visitors can read published posts only.
drop policy if exists "Published posts are readable" on public.posts;
create policy "Published posts are readable"
  on public.posts
  for select
  to anon, authenticated
  using (published = true);

-- Visitors can insert a contact message. There is no select policy,
-- so message rows are never readable with the anon key.
drop policy if exists "Anyone can send a message" on public.messages;
create policy "Anyone can send a message"
  on public.messages
  for insert
  to anon
  with check (true);

create index if not exists posts_published_created_at_idx
  on public.posts (published, created_at desc);
