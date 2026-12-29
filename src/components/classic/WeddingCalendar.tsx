import { dowClass, weddingMonth } from '@/lib/date';

const DOW = [
  { label: '월', dow: 1 },
  { label: '화', dow: 2 },
  { label: '수', dow: 3 },
  { label: '목', dow: 4 },
  { label: '금', dow: 5 },
  { label: '토', dow: 6 },
  { label: '일', dow: 0 },
];
const { blanks, days } = weddingMonth(1);

export function WeddingCalendar() {
  return (
    <div className="grid7">
      {DOW.map(({ label, dow }) => (
        <div key={label} className={`dow ${dowClass(dow) ?? ''}`}>
          {label}
        </div>
      ))}
      {Array.from({ length: blanks }, (_, i) => (
        <div key={`blank${i}`} />
      ))}
      {days.map(({ day, dow, isWedding }) =>
        isWedding ? (
          <div key={day} className="on">
            <span>{day}</span>
            <small>PM 3:00</small>
          </div>
        ) : (
          <div key={day} className={dowClass(dow)}>
            {day}
          </div>
        ),
      )}
    </div>
  );
}
