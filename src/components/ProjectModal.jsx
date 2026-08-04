import { useEffect } from 'react'
import { HiX } from 'react-icons/hi'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="card-surface rounded-xl max-w-lg w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] bg-gradient-to-br from-cyan/20 via-surface-2 to-surface p-6 flex flex-col">
          <div className="flex items-center gap-1.5 mb-4">
            <span className="h-3 w-3 rounded-full bg-white/20" />
            <span className="h-3 w-3 rounded-full bg-white/20" />
            <span className="h-3 w-3 rounded-full bg-white/20" />
          </div>
          <div className="flex-1 rounded-lg border border-white/10 bg-black/20 p-5 space-y-3">
            <div className="h-2.5 w-2/3 rounded bg-white/25" />
            <div className="h-2.5 w-1/2 rounded bg-white/15" />
            <div className="mt-4 h-20 w-full rounded bg-white/10" />
            <div className="h-2.5 w-3/5 rounded bg-white/15" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-bg/70 border border-border text-ink flex items-center justify-center hover:text-cyan"
          >
            <HiX size={18} />
          </button>
        </div>
        <div className="p-6">
          <p className="font-display text-xs uppercase tracking-widest text-cyan mb-1">{project.category}</p>
          <h3 className="font-display text-xl font-semibold text-ink">{project.title}</h3>
        </div>
      </div>
    </div>
  )
}
