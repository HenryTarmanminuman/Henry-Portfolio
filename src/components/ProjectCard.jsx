const gradients = [
  'from-cyan/25 via-surface-2 to-surface',
  'from-emerald/25 via-surface-2 to-surface',
  'from-violet-500/25 via-surface-2 to-surface',
  'from-cyan/20 via-emerald/10 to-surface',
  'from-amber-400/20 via-surface-2 to-surface',
  'from-emerald/20 via-cyan/10 to-surface',
]

export default function ProjectCard({ project, index = 0, onOpen }) {
  const gradient = gradients[index % gradients.length]

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="card-surface glow-border rounded-xl overflow-hidden text-left group"
    >
      <div className={`aspect-[4/3] bg-gradient-to-br ${gradient} p-4 flex flex-col`}>
        <div className="flex items-center gap-1.5 mb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-4 space-y-2 transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="h-2 w-2/3 rounded bg-white/25" />
          <div className="h-2 w-1/2 rounded bg-white/15" />
          <div className="mt-3 h-14 w-full rounded bg-white/10" />
          <div className="h-2 w-3/5 rounded bg-white/15" />
        </div>
      </div>
      <div className="p-5">
        <p className="font-display text-xs uppercase tracking-widest text-cyan mb-1">{project.category}</p>
        <h3 className="text-ink font-semibold">{project.title}</h3>
      </div>
    </button>
  )
}
