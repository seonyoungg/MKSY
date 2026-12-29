'use client';

import { useEffect, useRef, useState } from 'react';

/** 화면에 들어오면 떠오르는 섹션 */
export function Reveal({ className = '', ...props }: React.ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <section ref={ref} className={`${className} reveal${seen ? ' in' : ''}`} {...props} />;
}
