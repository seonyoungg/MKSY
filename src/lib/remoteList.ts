'use client';

import { useSyncExternalStore } from 'react';

type Snapshot<T> = { items: T[]; status: 'loading' | 'ready' | 'error' };

/** 서버에서 읽은 목록 하나를 여러 컴포넌트가 함께 씁니다. 처음 쓰일 때와 화면으로 돌아올 때 다시 읽습니다. */
export function createRemoteList<T>(load: () => Promise<T[]>) {
  const initial: Snapshot<T> = { items: [], status: 'loading' };
  let snapshot = initial;
  let latest = 0;
  const listeners = new Set<() => void>();

  const refresh = async () => {
    const request = ++latest;
    let next: Snapshot<T>;
    try {
      next = { items: await load(), status: 'ready' };
    } catch {
      // 한 번 읽은 뒤의 일시적인 실패라면 보이던 목록을 유지합니다.
      next = snapshot.status === 'ready' ? snapshot : { items: [], status: 'error' };
    }
    if (request !== latest) return;
    snapshot = next;
    listeners.forEach((notify) => notify());
  };

  const onVisible = () => {
    if (document.visibilityState === 'visible') refresh();
  };

  const subscribe = (notify: () => void) => {
    if (listeners.size === 0) {
      document.addEventListener('visibilitychange', onVisible);
      refresh();
    }
    listeners.add(notify);
    return () => {
      listeners.delete(notify);
      if (listeners.size === 0) document.removeEventListener('visibilitychange', onVisible);
    };
  };

  const useList = () =>
    useSyncExternalStore(
      subscribe,
      () => snapshot,
      () => initial,
    );

  return { useList, refresh, current: () => snapshot.items };
}
