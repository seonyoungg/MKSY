'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import { Lightbox } from '@/components/shared/Lightbox';
import { PHOTOS, thumbSrc } from '@/lib/photos';

const COLLAPSED_COUNT = 12;

export function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);
  const close = useCallback(() => setOpened(null), []);
  const visible = expanded ? PHOTOS : PHOTOS.slice(0, COLLAPSED_COUNT);

  return (
    <>
      <div className="gal">
        {visible.map((photo, i) => (
          <button key={photo.name} type="button" aria-label={`사진 ${i + 1} 크게 보기`} onClick={() => setOpened(i)}>
            <Image src={thumbSrc(photo)} alt="" width={280} height={280} unoptimized />
          </button>
        ))}
      </div>
      <div className="more">
        <button type="button" onClick={() => setExpanded(!expanded)}>
          {expanded ? '접기' : `사진 더 보기 (${PHOTOS.length - COLLAPSED_COUNT}장)`}
        </button>
      </div>
      {opened !== null && <Lightbox startIndex={opened} onClose={close} />}
    </>
  );
}
