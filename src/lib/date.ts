import { WEDDING_AT, WEDDING_DAY } from './wedding';

const DAY = 86_400_000;
const KST = 9 * 3_600_000;
const kstDay = (ms: number) => Math.floor((ms + KST) / DAY);

/** 한국 날짜 기준으로 예식까지 남은 날. 지났으면 음수 */
export const daysLeft = (now: number) => kstDay(WEDDING_AT) - kstDay(now);

export const formatYmd = (ms: number) => {
  const d = new Date(ms);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('.');
};

/** 예식이 있는 달의 달력. weekStart: 0 = 일요일 시작, 1 = 월요일 시작 */
export function weddingMonth(weekStart: 0 | 1) {
  const { year, month, date } = WEDDING_DAY;
  const firstDow = new Date(year, month - 1, 1).getDay();
  const length = new Date(year, month, 0).getDate();
  return {
    blanks: (firstDow - weekStart + 7) % 7,
    days: Array.from({ length }, (_, i) => ({ day: i + 1, dow: (firstDow + i) % 7, isWedding: i + 1 === date })),
  };
}

export const dowClass = (dow: number) => (dow === 0 ? 'sun' : dow === 6 ? 'sat' : undefined);
