import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function PageHero({ title, crumb }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-paper sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/30 blur-[110px]" />
        <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-accent-soft/20 blur-[110px]" />
      </div>
      <div className="container-px relative flex flex-col items-center gap-3 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-semibold sm:text-5xl"
        >
          {title}
        </motion.h1>
        <div className="flex items-center gap-2 text-sm text-paper/60">
          <Link to="/" className="transition-colors hover:text-accent-soft">
            Home
          </Link>
          <span>/</span>
          <span className="text-paper/85">{crumb}</span>
        </div>
      </div>
    </section>
  )
}
