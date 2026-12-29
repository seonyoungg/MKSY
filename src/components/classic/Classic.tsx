import Image from 'next/image';
import Link from 'next/link';
import { CopyButton, ToastProvider } from '@/components/shared/Toast';
import { ACCOUNTS, CONTACTS, MAPS, VENUE, telHref } from '@/lib/wedding';
import { RecordVisit } from '@/lib/visits';
import { Countdown } from './Countdown';
import { Cover } from './Cover';
import { Gallery } from './Gallery';
import { Icon, Wave } from './Icon';
import { Reveal } from './Reveal';
import { WeddingCalendar } from './WeddingCalendar';

const WIDE = '(max-width: 440px) 100vw, 440px';

const PEOPLE = [
  {
    role: '신랑',
    name: '서민규',
    img: '/img/groom.jpg',
    born: '1994년, 경기도 부천',
    tags: ['#여자친구만 바라보는 ISTP', '#신부 전담 안전지킴이', '#커피러버', '#신중함'],
  },
  {
    role: '신부',
    name: '박선영',
    img: '/img/bride.jpg',
    born: '1994년, 부산',
    tags: ['#말괄량이여도 남자친구에겐 착한 ESFP', '#신랑 마음 챙김이', '#감성충만', '#애교쟁이'],
  },
];

const PROGRAM = [
  { title: '오후 3시 · 예식', desc: '두 사람이 부부가 되는 시간' },
  { title: '예식 후 · 사진 촬영', desc: '함께 기념사진을 남겨주세요' },
  { title: '사진 촬영 후 · 식사', desc: '감사의 마음을 담은 식사 자리' },
];

const lead = { fontSize: 14, margin: '8px 0 14px' };

export function Classic({ className }: { className: string }) {
  return (
    <div className={`classic ${className}`}>
      <ToastProvider copiedText="복사되었습니다">
        <RecordVisit />
        <div className="wrap">
          <Cover />

          <Reveal className="greet">
            <span className="en">Invitation</span>
            <h2>초대합니다</h2>
            <Wave />
            <p className="body">
              <b className="ac">선</b>뜻 서로의 버디가 되어
              <br />
              <b className="ac">영</b>원히 함께할 다이빙을 시작합니다.
              <br />
              <b className="ac">민</b>규와 선영, 수많은 바다를 나란히 누벼온 두 사람이
              <br />
              <b className="ac">규</b>정된 수심도, 정해진 여정도 없이
              <br />
              평생 서로의 곁을 지키겠습니다.
              <br />
              <br />
              저희 두 사람의 새로운 출발에
              <br />
              함께하시어 자리를 빛내주시면 감사하겠습니다.
            </p>
            <div className="parents">
              <div>
                <b>서민규</b>
                <small>서춘호 · 이진숙의 아들</small>
              </div>
              <div>
                <b>박선영</b>
                <small>박현철 · 김미옥의 딸</small>
              </div>
            </div>
          </Reveal>

          <Reveal className="dive">
            <Image
              src="/img/sea1.jpg"
              alt="바다 속에서 Our Wedding Day 현수막을 든 두 사람"
              width={1400}
              height={788}
              sizes={WIDE}
            />
            <div className="cap">
              <span className="en">From the Sea</span>
              <h2>바다 아래에서 먼저 전한 소식</h2>
              <p>
                우리가 가장 좋아하는 바다에서
                <br />
                소중한 버디들과 함께 미리 약속했어요.
              </p>
            </div>
            <div className="two">
              <Image
                src="/img/sea2.jpg"
                alt="다이빙 친구들과 함께한 수중 사진"
                width={1400}
                height={788}
                sizes={WIDE}
              />
            </div>
          </Reveal>

          <Reveal className="gray">
            <span className="en">Groom &amp; Bride</span>
            <h2>신랑 신부 소개</h2>
            <Wave />
            <div className="couple">
              {PEOPLE.map((p) => (
                <div key={p.name}>
                  <div className="pic">
                    <Image src={p.img} alt={`${p.role} ${p.name}`} width={933} height={1400} sizes="200px" />
                  </div>
                  <div className="who">
                    <small>{p.role}</small>
                    {p.name}
                  </div>
                  <p className="born">{p.born}</p>
                  <div className="tags">
                    {p.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal id="calendar">
            <span className="en">Wedding Day</span>
            <div className="calhead">
              <small>예식일</small>
              <b>2027년 5월 29일 토요일 오후 3시</b>
            </div>
            <WeddingCalendar />
            <Countdown />
          </Reveal>

          <Reveal className="quote">
            <Image src="/img/quote.jpg" alt="노을 속 두 사람" width={933} height={1400} sizes={WIDE} />
            <p>
              깊이 내려갈수록 고요해지는 바다처럼
              <br />
              서로에게 가장 편안한 곳이 되어
              <br />
              오래오래 함께하겠습니다.
            </p>
          </Reveal>

          <Reveal>
            <span className="en">Gallery</span>
            <h2>갤러리</h2>
            <Wave />
            <Gallery />
          </Reveal>

          <Reveal className="gray" id="location">
            <span className="en">Location</span>
            <h2>오시는 길</h2>
            <Wave />
            <div className="addr">
              <div>
                <h3>웨딩시티 신도림 11층 그랜드볼룸홀</h3>
                <p>{VENUE.address}</p>
              </div>
              <CopyButton text={VENUE.copyText}>주소 복사</CopyButton>
            </div>
            <div className="maps">
              <a className="btn" href={MAPS.naver} target="_blank" rel="noopener">
                네이버 지도
              </a>
              <a className="btn" href={MAPS.kakao} target="_blank" rel="noopener">
                카카오맵
              </a>
              <a className="btn" href={MAPS.tmap} target="_blank" rel="noopener">
                티맵
              </a>
            </div>
            <dl className="how">
              <div>
                <dt>지하철</dt>
                <dd>
                  {VENUE.subway}
                  <br />
                  <b>{VENUE.subwayTip}</b>
                </dd>
              </div>
              <div>
                <dt>주차</dt>
                <dd>{VENUE.parking}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal>
            <span className="en">Program</span>
            <h2>예식 안내</h2>
            <Wave />
            <div className="prog">
              {PROGRAM.map(({ title, desc }) => (
                <div key={title}>
                  <Icon name="clock" size={16} />
                  <div>
                    {title}
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="gray">
            <span className="en">Contact</span>
            <h2>연락하기</h2>
            <p className="c muted" style={lead}>
              직접 축하 인사를 전하고 싶으시다면 편하게 연락 주세요.
            </p>
            {CONTACTS.map(({ role, name, phone }) => (
              <div className="row" key={phone}>
                <span>
                  <small>{role}</small>
                  {name}
                </span>
                <a href={telHref(phone)}>{phone}</a>
              </div>
            ))}
          </Reveal>

          <Reveal className="gray">
            <span className="en">With Heart</span>
            <h2>마음 전하실 곳</h2>
            <p className="c muted" style={lead}>
              참석이 어려우신 분들을 위해 계좌번호를 안내드립니다.
            </p>
            {ACCOUNTS.map(({ side, list }) => (
              <details className="acc" key={side}>
                <summary>{side} 계좌번호</summary>
                {list.map(({ owner, account }) => (
                  <div className="row" key={account}>
                    <span>
                      <small>{owner}</small>
                      <span>{account}</span>
                    </span>
                    <CopyButton text={account}>복사</CopyButton>
                  </div>
                ))}
              </details>
            ))}
          </Reveal>

          <Reveal>
            <h2>청첩장 공유하기</h2>
            <div className="share">
              <CopyButton>
                <i>
                  <Icon name="link" size={20} />
                </i>
                주소 복사
              </CopyButton>
            </div>
          </Reveal>

          <Reveal className="end">
            <Image src="/img/end.jpg" alt="서민규와 박선영" width={933} height={1400} sizes={WIDE} />
            <div>
              <h2>감사합니다</h2>
              <p>
                바쁘신 와중에도 저희의 시작을
                <br />
                축복해 주셔서 진심으로 감사드립니다.
                <br />
                서로에게 든든한 버디가 되어
                <br />
                예쁘게 살겠습니다.
              </p>
            </div>
          </Reveal>
          <footer>
            Minkyu &amp; Seonyoung · Dive into our forever
            <br />
            <Link
              href="/"
              style={{ color: '#8b9299', fontFamily: 'Pretendard, sans-serif', fontStyle: 'normal', fontSize: 12 }}
            >
              미니홈피 버전 보기
            </Link>
          </footer>
        </div>
      </ToastProvider>
    </div>
  );
}
