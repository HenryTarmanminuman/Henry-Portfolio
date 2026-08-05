import { useState } from 'react'
import { experience, education } from '../data/content.js'

export default function ExperienceEducation() {
  const [tab, setTab] = useState('experience')

  const items = tab === 'experience' ? experience : education

  return (
    <div className="card-surface rounded-xl p-6 sm:p-8">
      <div className="inline-flex rounded-lg border border-border bg-surface-2 p-1 mb-8">
        {[
          { key: 'experience', label: 'Experience' },
          { key: 'education', label: 'Education' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`font-display text-sm px-4 py-2 rounded-md transition-colors ${
              tab === t.key ? 'bg-cyan text-bg' : 'text-muted hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="space-y-6">
        {tab === 'experience'
          ? items.map((item, i) => (
              <li key={i} className="flex gap-4 border-l-2 border-border pl-5 relative">
                <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-cyan" />
                <div>
                  <p className="font-display text-xs text-emerald mb-1">{item.period}</p>
                  <h4 className="text-ink font-semibold">{item.role}</h4>
                  <p className="text-sm text-muted">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan hover:underline"
                      >
                        {item.place}
                      </a>
                    ) : (
                      item.place
                    )}{' '}
                    &middot; {item.location}
                  </p>
                </div>
              </li>
            ))
          : items.map((item, i) => (
              <li key={i} className="flex gap-4 border-l-2 border-border pl-5 relative">
                <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-emerald" />
                <div>
                  <p className="font-display text-xs text-emerald mb-1">{item.period}</p>
                  <h4 className="text-ink font-semibold">{item.school}</h4>
                  <p className="text-sm text-muted">
                    {item.course} &middot; {item.location}
                  </p>
                </div>
              </li>
            ))}
      </ul>
    </div>
  )
}
