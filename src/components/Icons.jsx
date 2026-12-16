const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const PinIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.6" />
  </svg>
)

export const CalendarIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
)

export const BusIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="3.5" width="16" height="14" rx="3" />
    <path d="M4 11h16M8 17.5V20M16 17.5V20" />
    <circle cx="8" cy="14.3" r="1" fill="currentColor" />
    <circle cx="16" cy="14.3" r="1" fill="currentColor" />
  </svg>
)

export const TrainIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="5" y="3" width="14" height="14" rx="3.5" />
    <path d="M5 10h14M8.5 20.5 10 17M15.5 20.5 14 17" />
    <circle cx="9" cy="13.5" r="1" fill="currentColor" />
    <circle cx="15" cy="13.5" r="1" fill="currentColor" />
  </svg>
)

export const CloseIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const ChevronIcon = ({ dir = 'right', ...p }) => (
  <svg {...base} {...p}>
    <path d={dir === 'right' ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
  </svg>
)

export const FingerIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.7-2.3L4.4 15.6a1.6 1.6 0 0 1 2.4-2.1L9 15" />
  </svg>
)
