import Image from 'next/image';
import { CopyButton } from '@/components/shared/Toast';
import { ACCOUNTS, CONTACTS, MAPS, VENUE, telHref } from '@/lib/wedding';
import { BRIDE_TAGS, GROOM_TAGS } from './profiles';

const PEOPLE = [
  { role: '신랑', name: '서민규', born: '1994, 부천', img: '/img/groom.jpg', tags: GROOM_TAGS },
  { role: '신부', name: '박선영', born: '1994, 부산', img: '/img/bride.jpg', tags: BRIDE_TAGS },
];

const soft = { color: 'var(--soft)', fontSize: 11 };

export function ProfilePane() {
  return (
    <>
      <div className="box letter">
        <h3>📖 초대합니다</h3>
        <span className="ac">선</span>뜻 서로의 버디가 되어
        <br />
        <span className="ac">영</span>원히 함께할 평생의 여정을 약속합니다.
        <br />
        <span className="ac">민</span>규와 선영, 수많은 바다를 함께 여행해 온 두 사람이
        <br />
        <span className="ac">규</span>정된 목적지 없이, 함께할 내일을 향해 나아가겠습니다.
        <br />
        <br />
        저희 두 사람의 새로운 출발에
        <br />
        함께하시어 자리를 빛내주시면 감사하겠습니다.
        <p style={{ margin: '8px 0 0', color: 'var(--soft)', fontSize: 11.5, lineHeight: 1.8 }}>
          서춘호 · 이진숙의 아들 서민규
          <br />
          박현철 · 김미옥의 딸 박선영
        </p>
      </div>

      <div className="box">
        <h3>🤍 두 사람을 소개합니다</h3>
        <div className="two">
          {PEOPLE.map((p) => (
            <div key={p.name}>
              <Image src={p.img} alt={`${p.role} ${p.name}`} width={933} height={1400} sizes="260px" />
              <div style={{ marginTop: 4 }}>
                <span className="o">{p.role}</span> {p.name} <span style={soft}>{p.born}</span>
              </div>
              <div className="ptags">
                {p.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="box">
        <h3>📍 오시는 길</h3>
        <div className="row">
          <span>
            신도림 웨딩시티 11층 그랜드볼룸홀
            <br />
            <small>{VENUE.address}</small>
          </span>
          <CopyButton className="btn" text={VENUE.copyText}>
            복사
          </CopyButton>
        </div>
        <div className="quick map" style={{ marginTop: 6 }}>
          <a className="btn" href={MAPS.naver} target="_blank" rel="noopener">
            네이버
          </a>
          <a className="btn" href={MAPS.kakao} target="_blank" rel="noopener">
            카카오
          </a>
          <a className="btn" href={MAPS.tmap} target="_blank" rel="noopener">
            티맵
          </a>
        </div>
        <dl className="kv">
          <dt>지하철</dt>
          <dd>
            {VENUE.subway}
            <br />
            <b className="o">{VENUE.subwayTip}</b>
          </dd>
          <dt>주차</dt>
          <dd>{VENUE.parking}</dd>
        </dl>
      </div>

      <div className="box">
        {ACCOUNTS.map(({ side, list }) => (
          <details key={side}>
            <summary>💝 마음 전하실 곳 · {side}</summary>
            <div>
              {list.map(({ owner, account }) => (
                <div className="row" key={account}>
                  <span>
                    <small>{owner}</small>
                    <span>{account}</span>
                  </span>
                  <CopyButton className="btn" text={account}>
                    복사
                  </CopyButton>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>

      <div className="box">
        <h3>📞 연락하기</h3>
        {CONTACTS.map(({ role, name, phone }) => (
          <div className="row" key={phone}>
            <span>
              <small>{role}</small>
              {name}
            </span>
            <a className="btn min-w" href={telHref(phone)}>
              {phone}
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
