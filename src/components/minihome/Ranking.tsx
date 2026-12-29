import type { RecordStatus, Score, Side } from '@/lib/records';

const MEDALS = ['🥇', '🥈', '🥉'];

export function Ranking({ scores, status }: { scores: Score[]; status: RecordStatus }) {
  const ranked = [...scores].sort((a, b) => b.best - a.best);
  const total = (side: Side) => ranked.filter((s) => s.side === side).reduce((sum, s) => sum + s.best, 0);
  const groom = total('g');
  const bride = total('b');
  const groomShare = groom + bride ? (groom / (groom + bride)) * 100 : 50;

  const statusText = {
    local: '미리보기라 기록은 이 기기에만 저장돼요.',
    loading: '기록을 불러오는 중…',
    ready: ranked.length ? `지금까지 ${ranked.length}명이 도전했어요` : '',
    error: '기록을 불러오지 못했어요. 잠시 뒤 다시 열어주세요.',
  };

  return (
    <>
      <div className="sec" style={{ marginTop: 12 }}>
        <h2>
          신랑측 vs 신부측 <span style={{ color: 'var(--soft)', fontSize: 10.5 }}>최고 기록 합계</span>
        </h2>
        <div className="vs">
          <div>
            신랑측<b>{groom}</b>
          </div>
          <span>VS</span>
          <div>
            신부측<b>{bride}</b>
          </div>
          <div className="bar">
            <i style={{ width: `${groomShare}%` }} />
          </div>
        </div>
      </div>
      <div className="sec">
        <h2>🏆 명예의 전당</h2>
        <p className="status">{statusText[status]}</p>
        <table className="rank">
          <thead>
            <tr>
              <th>순위</th>
              <th>닉네임</th>
              <th>소속</th>
              <th className="n">최고점</th>
            </tr>
          </thead>
          <tbody>
            {ranked.length === 0 && (status === 'ready' || status === 'local') && (
              <tr>
                <td colSpan={4} className="empty">
                  아직 기록이 없어요. 첫 기록의 주인공이 되어보세요!
                </td>
              </tr>
            )}
            {ranked.slice(0, 30).map((s, i) => (
              <tr key={s.id}>
                <td>{MEDALS[i] ? <span className="medal">{MEDALS[i]}</span> : i + 1}</td>
                <td>{s.nick}</td>
                <td>{s.side === 'g' ? '신랑측' : '신부측'}</td>
                <td className="n">{s.best}점</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
