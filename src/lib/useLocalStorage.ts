'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();
// localStorage를 쓸 수 없는 브라우저에서도 페이지를 닫기 전까지는 동작하도록
const memory = new Map<string, string>();

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onChange);
  };
};

const readRaw = (key: string) => {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
};

const parse = <T>(raw: string | null, fallback: T): T => {
  if (raw === null) return fallback;
  try {
    return (JSON.parse(raw) as T) ?? fallback;
  } catch {
    return fallback;
  }
};

/** fallback은 렌더마다 새로 만들지 말고 상수로 넘겨주세요. */
export function useLocalStorage<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );
  const value = useMemo(() => parse(raw, fallback), [raw, fallback]);

  const update = useCallback(
    (change: (current: T) => T) => {
      const next = JSON.stringify(change(parse(readRaw(key), fallback)));
      try {
        localStorage.setItem(key, next);
      } catch {
        memory.set(key, next);
      }
      listeners.forEach((notify) => notify());
    },
    [key, fallback],
  );

  return [value, update] as const;
}
