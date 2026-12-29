'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { createRemoteList } from './remoteList';
import { supabase } from './supabase';
import { useLocalStorage } from './useLocalStorage';

/*
 * 방명록과 게임 기록 저장소.
 * Supabase 환경 변수가 있으면 모든 하객이 함께 보고, 없으면 이 기기(localStorage)에만 저장합니다.
 */

export type Side = 'g' | 'b';
export type GuestEntry = { name: string; msg: string; av: number; at: number };
export type Score = { id: string; nick: string; side: Side; best: number; at: number };
export type RecordStatus = 'local' | 'loading' | 'ready' | 'error';

type NewEntry = Omit<GuestEntry, 'at'>;
type NewScore = Pick<Score, 'nick' | 'side' | 'best'>;
type Guestbook = { entries: GuestEntry[]; status: RecordStatus; add: (entry: NewEntry) => Promise<void> };
/** save는 최고 기록을 새로 세웠으면 true를 돌려줍니다. */
type Scores = { scores: Score[]; status: RecordStatus; save: (record: NewScore) => Promise<boolean> };

const findSame = (list: Score[], { nick, side }: NewScore) => list.find((s) => s.nick === nick && s.side === side);

/* ---------- 이 기기에만 저장 ---------- */

const NO_ENTRIES: GuestEntry[] = [];
const NO_SCORES: Score[] = [];

function useLocalGuestbook(): Guestbook {
  const [entries, update] = useLocalStorage('cy-gb', NO_ENTRIES);
  return {
    entries,
    status: 'local',
    add: async (entry) => update((list) => [{ ...entry, at: Date.now() }, ...list].slice(0, 50)),
  };
}

function useLocalScores(): Scores {
  const [scores, update] = useLocalStorage('cy-scores', NO_SCORES);
  return {
    scores,
    status: 'local',
    save: async (record) => {
      let isBest = true;
      update((list) => {
        const old = findSame(list, record);
        if (!old) return [...list, { ...record, id: `L${Date.now()}`, at: Date.now() }];
        isBest = record.best > old.best;
        return list.map((s) => (s === old ? { ...s, best: Math.max(s.best, record.best) } : s));
      });
      return isBest;
    },
  };
}

/* ---------- Supabase (테이블 정의: supabase/schema.sql) ---------- */

function createRemoteRecords(db: SupabaseClient) {
  const guestbook = createRemoteList<GuestEntry>(async () => {
    const { data } = await db
      .from('guestbook')
      .select('name, message, avatar, created_at')
      .order('created_at', { ascending: false })
      .limit(1000)
      .throwOnError();
    return data.map((r) => ({ name: r.name, msg: r.message, av: r.avatar, at: Date.parse(r.created_at) }));
  });

  const scores = createRemoteList<Score>(async () => {
    const { data } = await db
      .from('best_scores')
      .select('id, nick, side, score, created_at')
      .order('score', { ascending: false })
      .limit(1000)
      .throwOnError();
    return data.map((r) => ({
      id: String(r.id),
      nick: r.nick,
      side: r.side,
      best: r.score,
      at: Date.parse(r.created_at),
    }));
  });

  const add = async ({ name, msg, av }: NewEntry) => {
    await db.from('guestbook').insert({ name, message: msg, avatar: av }).throwOnError();
    await guestbook.refresh();
  };

  const save = async (record: NewScore) => {
    const { nick, side, best } = record;
    const old = findSame(scores.current(), record);
    await db.from('scores').insert({ nick, side, score: best }).throwOnError();
    await scores.refresh();
    return !old || best > old.best;
  };

  return {
    useGuestbook: (): Guestbook => {
      const { items, status } = guestbook.useList();
      return { entries: items, status, add };
    },
    useScores: (): Scores => {
      const { items, status } = scores.useList();
      return { scores: items, status, save };
    },
  };
}

export const { useGuestbook, useScores } = supabase
  ? createRemoteRecords(supabase)
  : { useGuestbook: useLocalGuestbook, useScores: useLocalScores };
