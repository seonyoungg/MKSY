import Image from 'next/image';
import { useCallback, useState } from 'react';
import { Lightbox } from '@/components/shared/Lightbox';
import { PHOTOS, thumbSrc } from '@/lib/photos';

export function AlbumPane() {
  const [opened, setOpened] = useState<number | null>(null);
  const close = useCallback(() => setOpened(null), []);

  return (
    <>
      <p className="status">전체 {PHOTOS.length}장 · 눌러서 크게 보기</p>
      <div className="album">
        {PHOTOS.map((photo, i) => (
          <button key={photo.name} type="button" aria-label={`사진 ${i + 1} 크게 보기`} onClick={() => setOpened(i)}>
            <Image src={thumbSrc(photo)} alt="" width={280} height={280} unoptimized />
          </button>
        ))}
      </div>
      {opened !== null && <Lightbox startIndex={opened} onClose={close} closeClassName="btn" />}
    </>
  );
}
