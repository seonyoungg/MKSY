'use client';

import { daysLeft } from '@/lib/date';
import { useNow } from '@/lib/useNow';
import { WEDDING_AT } from '@/lib/wedding';
import { Icon } from './Icon';

const secondsLeft = (now: number) => Math.max(0, Math.floor((WEDDING_AT - now) / 1000));
const calendarDaysLeft = (now: number) => Math.max(0, daysLeft(now));

export function Countdown() {
  const seconds = useNow(secondsLeft) ?? 0;
  const days = useNow(calendarDaysLeft);
  const units = [
    { label: 'DAYS', value: Math.floor(seconds / 86400) },
    { label: 'HOURS', value: Math.floor((seconds % 86400) / 3600) },
    { label: 'MIN', value: Math.floor((seconds % 3600) / 60) },
    { label: 'SEC', value: seconds % 60 },
  ];

  return (
    <div className="dd">
      <p>
        서민규 <Icon name="heart" size={12} color="var(--sea)" /> 박선영의 결혼식이{' '}
        <b style={{ color: 'var(--sea)' }}>{days ?? ''}일</b> 남았습니다
      </p>
      <div className="nums">
        {units.map(({ label, value }) => (
          <div key={label}>
            <b>{value}</b>
            <small>{label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
