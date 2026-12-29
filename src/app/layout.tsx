import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '민규 ♥ 선영의 미니홈피',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
