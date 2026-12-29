'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
};

/**
 * 현재 시각에서 계산한 값을 1초마다 갱신합니다.
 * 페이지는 빌드할 때 미리 만들어지므로 서버와 첫 렌더에서는 null입니다.
 */
export function useNow(select: (now: number) => number): number | null {
  return useSyncExternalStore<number | null>(
    subscribe,
    () => select(Date.now()),
    () => null,
  );
}
