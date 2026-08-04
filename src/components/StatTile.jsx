export default function StatTile({ value, label }) {
  return (
    <div className="card-surface glow-border rounded-xl p-6 text-center">
      <p className="font-display text-3xl font-bold text-gradient">{value}</p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}
