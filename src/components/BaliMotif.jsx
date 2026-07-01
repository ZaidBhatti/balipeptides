export function RiceTerraceDivider({ className = '' }) {
  return (
    <svg className={`terrace-divider ${className}`} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0,55 L100,55 L140,35 L220,35 L260,15 L360,15 L400,40 L520,40 L560,20 L680,20 L720,45 L860,45 L900,25 L1020,25 L1060,50 L1200,50 L1200,60 L0,60 Z"
        fill="currentColor"
        opacity="0.5"
      />
    </svg>
  )
}

export function GateMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 140" aria-hidden="true">
      <path d="M20 140 L20 40 Q20 15 35 8 L35 30 L20 40" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <path d="M80 140 L80 40 Q80 15 65 8 L65 30 L80 40" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
      <rect x="30" y="4" width="40" height="8" rx="1" fill="currentColor" opacity="0.5" />
    </svg>
  )
}
