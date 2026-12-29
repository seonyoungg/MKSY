import type { Metadata } from 'next';
import { Cormorant_Garamond } from 'next/font/google';
import { Classic } from '@/components/classic/Classic';
import '@/styles/classic.css';

export const metadata: Metadata = { title: '서민규 ♡ 박선영 결혼합니다' };

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: 'italic',
  variable: '--font-cormorant',
});

export default function ClassicPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard.min.css"
        precedence="default"
      />
      <Classic className={cormorant.variable} />
    </>
  );
}
