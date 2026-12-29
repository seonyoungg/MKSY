/** 두 버전이 함께 쓰는 예식 정보. 여기만 고치면 미니홈피와 클래식에 모두 반영됩니다. */
export const WEDDING_AT = Date.parse('2027-05-29T15:00:00+09:00');
export const WEDDING_DAY = { year: 2027, month: 5, date: 29 };

export const VENUE = {
  address: '서울 구로구 새말로 97',
  copyText: '서울 구로구 새말로 97 웨딩시티 신도림',
  subway: '1·2호선 신도림역 2번 출구 방향',
  subwayTip: '지하철역 안에서 테크노마트로 바로 연결돼요',
  parking: '3시간 무료',
};

const query = encodeURIComponent('웨딩시티 신도림');
export const MAPS = {
  naver: `https://map.naver.com/p/search/${query}`,
  kakao: `https://map.kakao.com/?q=${query}`,
  tmap: 'https://tmap.life',
};

export const CONTACTS = [
  { role: '신랑', name: '서민규', phone: '010-2589-3679' },
  { role: '신부', name: '박선영', phone: '010-3824-8111' },
];

export const ACCOUNTS = [
  { side: '신랑측', list: [{ owner: '신랑 서민규', account: '국민은행 233002-04-260477' }] },
  { side: '신부측', list: [{ owner: '신부 박선영', account: '카카오뱅크 3333-01-7343215' }] },
];

export const telHref = (phone: string) => `tel:${phone.replaceAll('-', '')}`;
