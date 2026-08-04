import { process } from '../data/content.js'

export default function ProcessSteps() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {process.map((item) => (
        <div key={item.step} className="card-surface glow-border rounded-xl p-6">
          <p className="font-display text-3xl font-bold text-gradient mb-3">{item.step}</p>
          <h4 className="text-ink font-semibold mb-2">{item.title}</h4>
          <p className="text-sm text-muted leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
