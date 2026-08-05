import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'

export default function ExperienceTabs({ experience, education }) {
  const [tab, setTab] = useState('experience')
  const items = tab === 'experience' ? experience : education

  return (
    <div>
      <Reveal className="mb-8 flex justify-center gap-2 sm:justify-start">
        {[
          { key: 'experience', label: 'My Experience' },
          { key: 'education', label: 'My Education' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab === t.key ? 'bg-ink text-paper' : 'bg-paper-dim text-ink-soft hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 border-l border-line pl-6"
        >
          {items.map((item, i) => (
            <div key={`${tab}-${i}`} className="relative">
              <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-paper" />
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">{item.period}</p>
              <h4 className="mt-1 font-display text-lg font-semibold text-ink">{item.place}</h4>
              <p className="text-sm text-ink-soft/80">
                {item.title} · {item.org}
              </p>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
