const stats = [
  { value: '5', label: 'Compounds in catalog' },
  { value: '≥99%', label: 'Minimum HPLC purity' },
  { value: '3rd-party', label: 'Independent lab testing' },
  { value: 'Same-day', label: 'Delivery, island-wide' },
]

export default function TrustBar() {
  return (
    <div className="trustbar">
      <div className="wrap trustgrid">
        {stats.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            {s.label}
          </div>
        ))}
      </div>
    </div>
  )
}
