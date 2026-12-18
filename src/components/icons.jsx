const base = { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', 'aria-hidden': true };

export const HeartIcon = ({ filled, size = 16 }) => (
  <svg {...base} width={size} height={size} fill={filled ? 'currentColor' : 'none'}>
    <path
      d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SearchIcon = ({ size = 20 }) => (
  <svg {...base} width={size} height={size} fill="none">
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
    <path d="m20 20-3.6-3.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const PlayIcon = ({ size = 20 }) => (
  <svg {...base} width={size} height={size} fill="currentColor">
    <path d="M8 5.14v13.72a.6.6 0 0 0 .92.5l10.6-6.86a.6.6 0 0 0 0-1L8.92 4.64A.6.6 0 0 0 8 5.14Z" />
  </svg>
);

export const PauseIcon = ({ size = 20 }) => (
  <svg {...base} width={size} height={size} fill="currentColor">
    <rect x="6.5" y="5" width="4" height="14" rx="1" />
    <rect x="13.5" y="5" width="4" height="14" rx="1" />
  </svg>
);

export const PrevIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size} fill="currentColor">
    <path d="M6 5h2v14H6zM19 5.5v13a.5.5 0 0 1-.78.42L9.5 12.42a.5.5 0 0 1 0-.84l8.72-6.5a.5.5 0 0 1 .78.42Z" />
  </svg>
);

export const NextIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size} fill="currentColor">
    <path d="M16 5h2v14h-2zM5 5.5v13a.5.5 0 0 0 .78.42l8.72-6.5a.5.5 0 0 0 0-.84L5.78 5.08A.5.5 0 0 0 5 5.5Z" />
  </svg>
);
