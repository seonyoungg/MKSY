import { useGuestbook, useScores } from '@/lib/records';
import { useVisitorCount } from '@/lib/visits';

export function GuestCount() {
  const visitors = useVisitorCount();
  const { entries } = useGuestbook();
  const { scores } = useScores();
  // 방문자 수를 읽지 못하면 글이나 기록을 남긴 사람 수로 대신합니다.
  return visitors ?? new Set([...scores.map((s) => s.id), ...entries.map((e) => e.name)]).size;
}
