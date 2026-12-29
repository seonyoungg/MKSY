const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 } as const;

const ICONS = {
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor" />,
  pin: (
    <g {...line}>
      <path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </g>
  ),
  calendar: (
    <g {...line}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </g>
  ),
  map: (
    <g {...line} strokeLinejoin="round">
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" />
      <path d="M9 4v14M15 6v14" />
    </g>
  ),
  link: (
    <g {...line} strokeLinecap="round">
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </g>
  ),
  clock: (
    <g {...line}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </g>
  ),
};

type IconProps = { name: keyof typeof ICONS; size?: number; color?: string };

export function Icon({ name, size = 22, color }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ color }} aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export function Wave() {
  return (
    <svg className="wave" viewBox="0 0 56 10" aria-hidden="true">
      <path
        d="M2 5c5-4 9-4 13 0s9 4 13 0 9-4 13 0 9 4 13 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
