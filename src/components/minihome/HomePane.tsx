import Image from 'next/image';
import { PHOTOS } from '@/lib/photos';
import { useGuestbook, useScores } from '@/lib/records';
import type { TabId } from './Minihome';

export function HomePane({ onGo }: { onGo: (tab: TabId) => void }) {
  return (
    <>
      <div className="sec">
        <h2>
          Updated news{' '}
          <button type="button" onClick={() => onGo('diary')}>
            more ›
          </button>
        </h2>
        <News />
      </div>
      <div className="sec">
        <h2>미니룸</h2>
        <div className="room">
          <Image
            src="/img/miniroom.svg"
            alt="바닷속 방에 서 있는 두 사람 캐릭터 픽셀 그림"
            width={1280}
            height={800}
            loading="eager"
            unoptimized
          />
        </div>
        <p className="cap">우리의 바닷속 신혼 미니룸 🐠🫧</p>
      </div>
      <div className="sec">
        <h2>예식 정보</h2>
        <div className="stat">
          <div>
            날짜<b>2027.05.29 토</b>
          </div>
          <div>
            시간<b>오후 3:00</b>
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            장소<b>신도림 웨딩시티 11층 그랜드볼룸홀</b>
          </div>
        </div>
      </div>
      <div className="quick">
        <button type="button" className="btn" onClick={() => onGo('prof')}>
          📖 초대장
        </button>
        <button type="button" className="btn" onClick={() => onGo('game')}>
          🎮 미니게임
        </button>
      </div>
    </>
  );
}

function News() {
  const { entries } = useGuestbook();
  const { scores } = useScores();
  const latestScores = [...scores].sort((a, b) => b.at - a.at).slice(0, 2);

  const news = [
    ...entries.slice(0, 2).map((e) => ({ key: `gb${e.at}`, kind: '방명록', text: `${e.name}: ${e.msg}` })),
    ...latestScores.map((s) => ({ key: s.id, kind: '게임', text: `${s.nick}님 ${s.best}점 기록!` })),
    { key: 'diary', kind: '다이어리', text: '2027.05.29 저희 결혼합니다 💍' },
    { key: 'album', kind: '사진첩', text: `웨딩 사진 ${PHOTOS.length}장 업로드` },
  ].slice(0, 5);

  return (
    <ul className="news">
      {news.map(({ key, kind, text }) => (
        <li key={key}>
          <span>{kind}</span>
          <em>{text}</em>
        </li>
      ))}
    </ul>
  );
}
