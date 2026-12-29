import { dowClass, weddingMonth } from '@/lib/date';

const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const { blanks, days } = weddingMonth(0);

export function DiaryPane() {
  return (
    <article className="post">
      <header>
        <b>2027.05.29 (토)</b>
        <span>예식 안내</span>
      </header>
      <div className="bd">
        <p>저희 결혼합니다 💍</p>
        <p>2027년 5월 29일 토요일 오후 3시</p>
        <p>웨딩시티 신도림 11층 그랜드볼룸홀</p>
        <div className="cal">
          {DOW.map((label, dow) => (
            <div key={label} className={`dw ${dowClass(dow) ?? ''}`}>
              {label}
            </div>
          ))}
          {Array.from({ length: blanks }, (_, i) => (
            <div key={`blank${i}`} />
          ))}
          {days.map(({ day, dow, isWedding }) => (
            <div key={day} className={isWedding ? 'on' : dowClass(dow)}>
              {isWedding ? <span>{day}</span> : day}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
