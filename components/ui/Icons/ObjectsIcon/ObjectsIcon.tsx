type ObjectsIconProps = {
  className?: string
}

export function ObjectsIcon({ className }: ObjectsIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 9 C8 3 11 15 16 9 S22 3 25 9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M5 24 L9 15 L14 20 L19 14 L23 24 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
