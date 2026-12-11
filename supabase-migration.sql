-- =========================================================================
-- supabase-migration.sql
-- クライアントの Supabase プロジェクトで初回に1度だけ実行してください。
-- Supabase ダッシュボード → SQL Editor → 全文貼り付けて Run。
-- =========================================================================

-- news テーブル
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  cat text not null,
  title text not null,
  body text default '',
  status text not null default 'draft' check (status in ('draft','scheduled','published')),
  publish_at timestamptz,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists news_status_date_idx on public.news (status, date desc);
create index if not exists news_publish_at_idx  on public.news (publish_at);

-- Row Level Security 有効化
alter table public.news enable row level security;

-- 管理者は「認証済みユーザー全員」ではなく、この台帳に登録したユーザーだけです。
-- このテーブルはブラウザへ公開せず、SQL Editor または service_role のサーバー処理からのみ更新します。
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.news_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
revoke all on table private.news_admins from public, anon, authenticated;

create or replace function public.is_news_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from private.news_admins
    where user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_news_admin() from public;
grant execute on function public.is_news_admin() to authenticated;

-- 旧ポリシー（ダッシュボードで手作成された名前）も削除する。
-- RLS ポリシーは OR で効くため、残すと「認証済みなら誰でも全権限」が生き続ける。
drop policy if exists "public read published" on public.news;
drop policy if exists "auth full access" on public.news;

-- 公開ポリシー: 一般訪問者は 公開済み / 予約投稿で時刻到達 のみ閲覧可能
drop policy if exists "Public can read published news" on public.news;
create policy "Public can read published news"
on public.news for select
to anon, authenticated
using (
  status = 'published'
  or (status = 'scheduled' and publish_at is not null and publish_at <= now())
);

-- 管理者だけが下書きを含む全件を閲覧・作成・更新・削除可能
drop policy if exists "Authenticated full access" on public.news;
drop policy if exists "News admins can read all news" on public.news;
create policy "News admins can read all news"
on public.news for select
to authenticated
using ((select public.is_news_admin()));

drop policy if exists "News admins can insert news" on public.news;
create policy "News admins can insert news"
on public.news for insert
to authenticated
with check ((select public.is_news_admin()));

drop policy if exists "News admins can update news" on public.news;
create policy "News admins can update news"
on public.news for update
to authenticated
using ((select public.is_news_admin()))
with check ((select public.is_news_admin()));

drop policy if exists "News admins can delete news" on public.news;
create policy "News admins can delete news"
on public.news for delete
to authenticated
using ((select public.is_news_admin()));

-- 初回だけ、Auth の Users 画面で対象ユーザーの UUID を確認して SQL Editor から登録します。
-- ブラウザや公開コードからこの台帳を更新しないでください。
-- insert into private.news_admins (user_id) values ('管理者の auth.users.id');

-- =========================================================================
-- （任意）初期データの投入例。必要なければ削除してください。
-- =========================================================================
-- insert into public.news (date, cat, title, body, status) values
--   (current_date, 'お知らせ', 'サイトを公開しました', '本日よりサイトを公開いたします。', 'published');
