import type { Metadata } from 'next';
import { Minihome } from '@/components/minihome/Minihome';
import '@/styles/minihome.css';

export const metadata: Metadata = { title: '민규 ♥ 선영의 미니홈피' };

export default function MinihomePage() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/galmuri/dist/galmuri.css" precedence="default" />
      <Minihome />
    </>
  );
}
