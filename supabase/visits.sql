-- 방문자 수. schema.sql을 실행한 뒤 SQL Editor에서 한 번 실행하세요.
-- 기기마다 만든 무작위 번호만 저장하고, 하객은 전체 숫자만 볼 수 있습니다.

create table public.visits (
  visitor uuid primary key,
  created_at timestamptz not null default now()
);
alter table public.visits enable row level security;
revoke all on public.visits from anon, authenticated;

-- 처음 온 기기면 기록하고 지금까지의 방문자 수를 돌려줍니다. 번호가 없으면 세지 않고 숫자만 돌려줍니다.
create function public.visit(visitor_id uuid default null) returns bigint
language plpgsql security definer set search_path = '' as $$
begin
  if visitor_id is not null then
    insert into public.visits (visitor) values (visitor_id) on conflict do nothing;
  end if;
  return (select count(*) from public.visits);
end;
$$;
revoke execute on function public.visit(uuid) from public;
grant execute on function public.visit(uuid) to anon;
