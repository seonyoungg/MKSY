'use client';

import { useEffect, useState } from 'react';
import { supabase } from './supabase';

const KEY = 'cy-visitor';

/** 이 기기의 무작위 번호. 저장할 수 없는 브라우저면 null (열 때마다 새로 세지 않도록) */
const visitorId = () => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved;
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const id = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(KEY, id);
    return id;
  } catch {
    return null;
  }
};

const visit = async (): Promise<number | null> => {
  if (!supabase) return null;
  // 개발 중에 연 화면은 세지 않고 숫자만 읽습니다.
  const id = location.hostname === 'localhost' ? null : visitorId();
  const { data, error } = await supabase.rpc('visit', { visitor_id: id });
  return error ? null : data;
};

let request: Promise<number | null> | null = null;

/** 방문을 한 번 기록하고 전체 방문자 수를 돌려줍니다. 아직 모르거나 읽지 못하면 null */
export function useVisitorCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    request ??= visit();
    let active = true;
    request.then((n) => active && setCount(n));
    return () => {
      active = false;
    };
  }, []);
  return count;
}

/** 숫자를 보여주지 않는 페이지에서 방문만 기록합니다. */
export function RecordVisit() {
  useVisitorCount();
  return null;
}
