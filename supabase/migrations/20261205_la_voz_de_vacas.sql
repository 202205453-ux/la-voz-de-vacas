create extension if not exists pgcrypto;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null default 'Comunidad',
  kicker text,
  excerpt text not null default '',
  body text not null default '',
  image_url text,
  image_alt text,
  page_number integer,
  read_time text not null default '3 min',
  featured boolean not null default false,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null default '',
  image_url text,
  image_alt text,
  href text,
  placement text not null default 'home' check (placement in ('home', 'article', 'both')),
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vacas_editors (
  id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.reader_bookmarks (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  article_slug text not null references public.articles(slug) on update cascade on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, article_slug)
);

create index if not exists articles_status_published_at_idx on public.articles (status, published_at desc);
create index if not exists articles_category_idx on public.articles (category);
create index if not exists announcements_status_created_at_idx on public.announcements (status, created_at desc);
create index if not exists reader_bookmarks_article_slug_idx on public.reader_bookmarks (article_slug);

alter table public.articles enable row level security;
alter table public.announcements enable row level security;
alter table public.vacas_editors enable row level security;
alter table public.reader_bookmarks enable row level security;

drop policy if exists "published articles are readable" on public.articles;
create policy "published articles are readable" on public.articles
  for select to anon, authenticated using (status = 'published');

drop policy if exists "published announcements are readable" on public.announcements;
create policy "published announcements are readable" on public.announcements
  for select to anon, authenticated using (status = 'published');

drop policy if exists "Editors can check their own access" on public.vacas_editors;
create policy "Editors can check their own access" on public.vacas_editors
  for select to authenticated using (id = (select auth.uid()));

drop policy if exists "Readers select their bookmarks" on public.reader_bookmarks;
create policy "Readers select their bookmarks" on public.reader_bookmarks
  for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "Readers create their bookmarks" on public.reader_bookmarks;
create policy "Readers create their bookmarks" on public.reader_bookmarks
  for insert to authenticated with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.articles a where a.slug = article_slug and a.status = 'published')
  );
drop policy if exists "Readers remove their bookmarks" on public.reader_bookmarks;
create policy "Readers remove their bookmarks" on public.reader_bookmarks
  for delete to authenticated using (user_id = (select auth.uid()));

drop policy if exists "Editorial access to articles" on public.articles;
create policy "Editorial access to articles" on public.articles
  for all to authenticated
  using ((select exists (select 1 from public.vacas_editors where id = (select auth.uid()))))
  with check ((select exists (select 1 from public.vacas_editors where id = (select auth.uid()))));

drop policy if exists "Editorial access to announcements" on public.announcements;
create policy "Editorial access to announcements" on public.announcements
  for all to authenticated
  using ((select exists (select 1 from public.vacas_editors where id = (select auth.uid()))))
  with check ((select exists (select 1 from public.vacas_editors where id = (select auth.uid()))));

revoke all on public.vacas_editors from public, anon, authenticated;
grant select on public.vacas_editors to authenticated;
grant select on public.articles, public.announcements to anon, authenticated;
grant insert, update, delete on public.articles, public.announcements to authenticated;
grant select, delete on public.reader_bookmarks to authenticated;
grant insert (article_slug) on public.reader_bookmarks to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('vacas-media', 'vacas-media', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "Vacas editors upload images" on storage.objects;
create policy "Vacas editors upload images" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'vacas-media' and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select exists (select 1 from public.vacas_editors where id = (select auth.uid())))
  );
drop policy if exists "Vacas editors select images" on storage.objects;
create policy "Vacas editors select images" on storage.objects
  for select to authenticated using (
    bucket_id = 'vacas-media' and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select exists (select 1 from public.vacas_editors where id = (select auth.uid())))
  );
drop policy if exists "Vacas editors remove images" on storage.objects;
create policy "Vacas editors remove images" on storage.objects
  for delete to authenticated using (
    bucket_id = 'vacas-media' and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select exists (select 1 from public.vacas_editors where id = (select auth.uid())))
  );

notify pgrst, 'reload schema';
