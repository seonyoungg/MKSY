'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

type ToastApi = { toast: (text: string) => void; copy: (text: string) => Promise<void> };

const ToastContext = createContext<ToastApi | null>(null);

export function useToast() {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast는 ToastProvider 안에서만 쓸 수 있어요');
  return api;
}

export function ToastProvider({ copiedText, children }: { copiedText: string; children: React.ReactNode }) {
  const [text, setText] = useState('');
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((message: string) => {
    setText(message);
    setVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), 1800);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const api = useMemo<ToastApi>(
    () => ({
      toast,
      copy: async (value) => {
        try {
          await navigator.clipboard.writeText(value);
          toast(copiedText);
        } catch {
          toast(value);
        }
      },
    }),
    [toast, copiedText],
  );

  return (
    <ToastContext value={api}>
      {children}
      <div className={visible ? 'toast show' : 'toast'} role="status" aria-live="polite">
        {text}
      </div>
    </ToastContext>
  );
}

/** text를 넘기지 않으면 현재 페이지 주소를 복사합니다. */
export function CopyButton({ text, ...props }: { text?: string } & React.ComponentProps<'button'>) {
  const { copy } = useToast();
  return <button type="button" {...props} onClick={() => copy(text ?? location.href)} />;
}
