import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectModal from '../components/ProjectModal.jsx'
import { projectFilters, projects } from '../data/content.js'

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  )

  return (
    <div className="container-page py-16 sm:py-20">
      <p className="font-display text-sm text-emerald mb-3">
        <span className="text-cyan">$</span> ls portfolio/
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">Portfolio</h1>
      <p className="text-muted max-w-lg mb-10">
        A set of design and front-end concepts exploring layout, UI, and branding ideas.
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        {projectFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`font-display text-sm px-4 py-2 rounded-full border transition-colors ${
              filter === f.key
                ? 'bg-cyan text-bg border-cyan'
                : 'border-border text-muted hover:text-ink hover:border-cyan/40'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} onOpen={setActive} />
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  )
}
