import { motion } from 'framer-motion'

export default function SkillBar({ name, level }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm text-ink">{name}</span>
        <span className="font-display text-xs text-cyan">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-surface-2 border border-border overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan to-emerald"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
