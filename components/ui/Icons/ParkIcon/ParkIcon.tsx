type ParkIconProps = {
  className?: string
}

export function ParkIcon({ className }: ParkIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 3 L20 11 H17 L22 18 H6 L11 11 H8 Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M14 18 V25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
