import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineX, HiOutlineZoomIn } from 'react-icons/hi'
import { galleryFilters, projects } from '../data/content'
import { gallery } from '../data/images'
import Reveal from './Reveal'

export default function ProjectGallery() {
  const [filter, setFilter] = useState('*')
  const [active, setActive] = useState(null)

  const visible = useMemo(
    () => (filter === '*' ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter],
  )

  return (
    <div>
      <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
        {galleryFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              filter === f.key ? 'bg-ink text-paper' : 'bg-paper-dim text-ink-soft hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {visible.map((project) => (
            <motion.button
              type="button"
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(project)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink text-left"
            >
              <img
                src={gallery[project.img]}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/10 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="mb-2 grid h-9 w-9 place-items-center self-end rounded-full bg-accent text-paper">
                  <HiOutlineZoomIn />
                </span>
                <h4 className="font-display text-lg font-semibold text-paper">{project.title}</h4>
                <p className="text-sm text-paper/70">{project.category}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-paper"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-paper hover:bg-accent"
              >
                <HiOutlineX size={18} />
              </button>
              <img src={gallery[active.img]} alt={active.title} className="max-h-[60vh] w-full object-cover" />
              <div className="p-6">
                <h4 className="font-display text-xl font-semibold text-ink">{active.title}</h4>
                <p className="mt-1 text-sm text-ink-soft/70">{active.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
