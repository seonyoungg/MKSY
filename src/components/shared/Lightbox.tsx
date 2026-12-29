'use client';

import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PHOTOS, photoSrc } from '@/lib/photos';

type Props = { startIndex: number; onClose: () => void; closeClassName?: string };

/** 열려 있을 때만 렌더링하세요. */
export function Lightbox({ startIndex, onClose, closeClassName }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const dragFrom = useRef<number | null>(null);
  const [index, setIndex] = useState(startIndex);
  const last = PHOTOS.length - 1;

  const move = useCallback((step: number) => {
    const el = track.current;
    if (!el) return;
    const current = Math.round(el.scrollLeft / el.clientWidth);
    const next = Math.max(0, Math.min(PHOTOS.length - 1, current + step));
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  }, []);

  useLayoutEffect(() => {
    const el = track.current;
    if (el) el.scrollLeft = startIndex * el.clientWidth;
  }, [startIndex]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    // 터치는 브라우저 스크롤이 처리하고, 마우스 드래그만 직접 넘깁니다.
    const onPointerUp = (e: PointerEvent) => {
      if (dragFrom.current === null) return;
      const dx = e.clientX - dragFrom.current;
      dragFrom.current = null;
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [move, onClose]);

  return (
    <div className="lb open" role="dialog" aria-modal="true" aria-label="사진 크게 보기">
      <div className="tb">
        <span>
          {index + 1} / {PHOTOS.length}
        </span>
        <button type="button" className={closeClassName} onClick={onClose}>
          닫기
        </button>
      </div>
      <div className="stage">
        <div
          className="track"
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse') dragFrom.current = e.clientX;
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          {PHOTOS.map((photo, i) => (
            <div className="slide" key={photo.name}>
              <Image
                src={photoSrc(photo)}
                alt={`사진 ${i + 1}`}
                width={photo.width}
                height={photo.height}
                unoptimized
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          className="nav prev"
          aria-label="이전 사진"
          disabled={index <= 0}
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="nav next"
          aria-label="다음 사진"
          disabled={index >= last}
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
