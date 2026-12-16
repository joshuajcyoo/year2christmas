// Simple line icons. They use currentColor, so they take the text color
// of whatever they're inside (set in App.css).

const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export function CheckIcon() {
  return (
    <svg {...base} strokeWidth={3}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function GiftIcon() {
  return (
    <svg {...base}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
      <path d="M12 8v13" />
      <path d="M12 8C10.5 5 7 4.5 7 6.75S9.5 8 12 8z" />
      <path d="M12 8c1.5-3 5-3.5 5-1.25S14.5 8 12 8z" />
    </svg>
  )
}

export function LockIcon() {
  return (
    <svg {...base}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
      <path d="M12 15.5v2" />
    </svg>
  )
}

export function PhotoIcon() {
  return (
    <svg {...base}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.75" />
      <path d="M21 15.5l-4.5-4.5L7 19.5" />
    </svg>
  )
}
