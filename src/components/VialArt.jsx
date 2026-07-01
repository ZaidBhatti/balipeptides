export default function VialArt({ accent = '#C1622D', label = '10mg' }) {
  const gradId = `liquid-${accent.replace('#', '')}`
  return (
    <svg viewBox="0 0 120 180" className="vial-art" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* cap */}
      <rect x="42" y="8" width="36" height="16" rx="3" fill="#8A8471" opacity="0.85" />
      <rect x="42" y="20" width="36" height="6" fill="#5c5849" opacity="0.6" />
      {/* neck */}
      <rect x="50" y="26" width="20" height="14" fill="#EDE7D6" opacity="0.15" />
      {/* body */}
      <rect x="30" y="40" width="60" height="120" rx="10" fill="#EDE7D6" opacity="0.08" stroke="#EDE7D6" strokeOpacity="0.25" strokeWidth="1.5" />
      {/* liquid fill */}
      <rect x="33" y="95" width="54" height="62" rx="7" fill={`url(#${gradId})`} />
      {/* label band */}
      <rect x="30" y="78" width="60" height="26" fill="#0F221C" fillOpacity="0.55" stroke="#EDE7D6" strokeOpacity="0.2" strokeWidth="1" />
      <text x="60" y="94" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#F2EEE2" letterSpacing="1">
        {label}
      </text>
      {/* highlight */}
      <rect x="36" y="46" width="6" height="106" rx="3" fill="#F2EEE2" opacity="0.12" />
    </svg>
  )
}
