import { useGuestbook, useScores } from '@/lib/records';

export function GuestCount() {
  const { entries } = useGuestbook();
  const { scores } = useScores();
  return new Set([...scores.map((s) => s.id), ...entries.map((e) => e.name)]).size;
}
