'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ToastProvider } from '@/components/shared/Toast';
import { AlbumPane } from './AlbumPane';
import { Bgm } from './Bgm';
import { DDay } from './DDay';
import { DiaryPane } from './DiaryPane';
import { GamePane } from './GamePane';
import { GuestbookPane } from './GuestbookPane';
import { GuestCount } from './GuestCount';
import { HomePane } from './HomePane';
import { ProfileCard } from './ProfileCard';
import { ProfilePane } from './ProfilePane';

const TABS = [
  { id: 'home', label: '홈' },
  { id: 'prof', label: '프로필' },
  { id: 'diary', label: '다이어리' },
  { id: 'album', label: '사진첩' },
  { id: 'game', label: '게임' },
  { id: 'guest', label: '방명록' },
] as const;

export type TabId = (typeof TABS)[number]['id'];

export function Minihome() {
  const [tab, setTab] = useState<TabId>('home');

  const panes: Record<TabId, React.ReactNode> = {
    home: <HomePane onGo={setTab} />,
    prof: <ProfilePane />,
    diary: <DiaryPane />,
    album: <AlbumPane />,
    game: <GamePane />,
    guest: <GuestbookPane />,
  };

  return (
    <div className="mini">
      <ToastProvider copiedText="복사했어요!">
        <div className="stage">
          <div className="top">
            <span>
              TODAY{' '}
              <b>
                <DDay />
              </b>{' '}
              | GUEST{' '}
              <b>
                <GuestCount />
              </b>
            </span>
            <Bgm />
          </div>

          <div className="wrap">
            <nav className="tabs" role="tablist" aria-label="메뉴">
              {TABS.map(({ id, label }) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
                  {label}
                </button>
              ))}
            </nav>
            <div className="frame">
              <div className="inner">
                <div className={tab === 'home' ? 'book' : 'book full'}>
                  <ProfileCard />
                  <main className="panel right">
                    <div className="ttl">
                      <h1>민규 ♥ 선영의 미니홈피</h1>
                      <small>
                        <DDay />
                      </small>
                    </div>
                    {/* 탭을 옮겨도 쓰던 글과 게임이 유지되도록 모두 마운트해 두고 숨깁니다. */}
                    {TABS.map(({ id }) => (
                      <div key={id} hidden={tab !== id}>
                        {panes[id]}
                      </div>
                    ))}
                  </main>
                </div>
              </div>
            </div>
          </div>
          <p className="foot">
            민규 ♥ 선영의 미니홈피 · 2027.05.29 · <Link href="/classic">클래식 버전 보기</Link>
          </p>
        </div>
      </ToastProvider>
    </div>
  );
}
