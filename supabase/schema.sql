-- 청첩장 방명록과 게임 기록. Supabase SQL Editor에서 전체를 한 번 실행하세요.
-- 하객은 로그인 없이 읽고 남길 수만 있고, 수정과 삭제는 대시보드에서만 할 수 있습니다.

create table public.guestbook (
  id bigint generated always as identity primary key,
  name text not null check (char_length(btrim(name)) between 1 and 12),
  message text not null check (char_length(btrim(message)) between 1 and 300),
  avatar smallint not null check (avatar between 0 and 7),
  created_at timestamptz not null default now()
);

create table public.scores (
  id bigint generated always as identity primary key,
  nick text not null check (char_length(btrim(nick)) between 1 and 12),
  side text not null check (side in ('g', 'b')),
  score integer not null check (score between 0 and 5000),
  created_at timestamptz not null default now()
);
create index scores_best_idx on public.scores (nick, side, score desc, created_at);

-- 닉네임과 소속이 같으면 한 사람으로 보고 최고 기록만 보여줍니다.
create view public.best_scores with (security_invoker = true) as
select distinct on (nick, side) id, nick, side, score, created_at
from public.scores
order by nick, side, score desc, created_at;

alter table public.guestbook enable row level security;
alter table public.scores enable row level security;

create policy "누구나 방명록 읽기" on public.guestbook for select to anon using (true);
create policy "누구나 방명록 남기기" on public.guestbook for insert to anon with check (true);
create policy "누구나 기록 읽기" on public.scores for select to anon using (true);
create policy "누구나 기록 남기기" on public.scores for insert to anon with check (true);

revoke all on public.guestbook, public.scores, public.best_scores from anon, authenticated;
grant select on public.guestbook, public.scores, public.best_scores to anon;
grant insert (name, message, avatar) on public.guestbook to anon;
grant insert (nick, side, score) on public.scores to anon;
