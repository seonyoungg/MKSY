import { daysLeft } from '@/lib/date';
import { useNow } from '@/lib/useNow';

export function DDay() {
  const left = useNow(daysLeft);
  if (left === null) return 'D-';
  if (left === 0) return 'D-DAY';
  return left > 0 ? `D-${left}` : `D+${-left}`;
}
