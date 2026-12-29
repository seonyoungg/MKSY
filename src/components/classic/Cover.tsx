import Image from 'next/image';
import { Icon } from './Icon';

// 서버와 브라우저의 결과가 같아야 해서 난수 대신 흩어진 고정값을 씁니다.
const BUBBLES = Array.from({ length: 10 }, (_, i) => {
  const size = 4 + ((i * 5) % 9);
  return {
    left: `${(i * 37 + 11) % 100}%`,
    width: size,
    height: size,
    animationDuration: `${8 + ((i * 3) % 9)}s`,
    animationDelay: `-${(i * 7) % 12}s`,
  };
});

export function Cover() {
  return (
    <section className="lock" aria-label="표지">
      <Image
        src="/img/cover-classic.jpg"
        alt="서민규와 박선영의 웨딩 사진"
        width={933}
        height={2000}
        sizes="(max-width: 440px) 100vw, 440px"
        preload
      />
      <div className="bubbles" aria-hidden="true">
        {BUBBLES.map((style, i) => (
          <span key={i} style={style} />
        ))}
      </div>
      <div className="clock">
        <Icon name="heart" />
        <div className="day">5월 29일 토요일</div>
        <div className="time">3:00</div>
      </div>
      <div className="noti">
        <div>
          <i>
            <Icon name="heart" color="var(--sea)" />
          </i>
          <span>
            <b>서민규 &amp; 박선영</b>평생의 짝꿍이 되기로 했어요.
            <br />
            오셔서 축하해 주세요.
          </span>
        </div>
        <div>
          <i>
            <Icon name="pin" color="var(--warm)" />
          </i>
          <span>
            <b>결혼식</b>2027년 5월 29일 토요일 오후 3시
            <br />
            웨딩시티 신도림 11층 그랜드볼룸홀
          </span>
        </div>
      </div>
      <div className="dock">
        <a href="#calendar" aria-label="예식 날짜 보기">
          <Icon name="calendar" />
        </a>
        <a href="#location" aria-label="오시는 길 보기">
          <Icon name="map" />
        </a>
      </div>
      <div className="bar" aria-hidden="true" />
    </section>
  );
}
