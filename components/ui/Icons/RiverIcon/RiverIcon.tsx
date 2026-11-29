type RiverIconProps = {
  className?: string
}

export function RiverIcon({ className }: RiverIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 11 C8 5 11 17 16 11 S22 5 25 11"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M3 20 C8 14 11 26 16 20 S22 14 25 20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
