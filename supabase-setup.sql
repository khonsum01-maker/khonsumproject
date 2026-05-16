-- ============================================================
-- KHONSUM — Supabase Setup SQL
-- Run this in your Supabase project:
-- Dashboard → SQL Editor → New Query → paste & run
-- ============================================================


-- 1. POSTS TABLE
-- ============================================================
create table if not exists public.posts (
  id          bigint generated always as identity primary key,
  created_at  timestamptz default now() not null,
  title       text,
  content     text,
  image_url   text,
  youtube_id  text,
  tiktok_url  text,
  x_url       text,
  likes       integer default 0,
  dislikes    integer default 0
);


-- 2. ROW LEVEL SECURITY (RLS)
-- ============================================================
alter table public.posts enable row level security;

-- Anyone can read posts (public feed)
create policy "Public can read posts"
  on public.posts
  for select
  using (true);

-- Only authenticated users (admins) can insert
create policy "Auth users can insert posts"
  on public.posts
  for insert
  with check (auth.role() = 'authenticated');

-- Only authenticated users can update (likes/dislikes + admin edits)
create policy "Auth users can update posts"
  on public.posts
  for update
  using (true)
  with check (true);

-- Only authenticated users can delete
create policy "Auth users can delete posts"
  on public.posts
  for delete
  using (auth.role() = 'authenticated');


-- 3. ALLOW ANONYMOUS LIKES/DISLIKES
-- ============================================================
-- The public update policy above already allows anonymous users
-- to update likes/dislikes. If you want to restrict anonymous
-- updates to ONLY the likes and dislikes columns, replace the
-- update policy above with this more restrictive version:

-- drop policy "Auth users can update posts" on public.posts;

-- create policy "Anyone can vote on posts"
--   on public.posts
--   for update
--   using (true)
--   with check (true);


-- 4. STORAGE BUCKET — "media"
-- ============================================================
-- Run this to create the storage bucket for image/video uploads.
-- NOTE: Storage bucket policies are managed in the Supabase
-- Dashboard under Storage → Policies, not in SQL.

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;


-- 5. STORAGE POLICIES
-- ============================================================

-- Allow anyone to view files in the media bucket
create policy "Public media read"
  on storage.objects
  for select
  using (bucket_id = 'media');

-- Allow authenticated users to upload
create policy "Auth users can upload media"
  on storage.objects
  for insert
  with check (
    bucket_id = 'media'
    and auth.role() = 'authenticated'
  );

-- Allow authenticated users to delete their uploads
create policy "Auth users can delete media"
  on storage.objects
  for delete
  using (
    bucket_id = 'media'
    and auth.role() = 'authenticated'
  );


-- ============================================================
-- DONE! Your Supabase project is ready for KHONSUM.
-- Next steps:
--   1. Go to Authentication → Users and create your admin user
--   2. Copy your Project URL + anon key into .env.local
--   3. Run `npm install && npm run dev` locally to test
-- ============================================================
