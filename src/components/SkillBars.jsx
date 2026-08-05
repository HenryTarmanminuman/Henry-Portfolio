import { motion } from 'framer-motion'
import Reveal from './Reveal'

export default function SkillBars({ skills }) {
  return (
    <div className="flex flex-col gap-5">
      {skills.map((skill, i) => (
        <Reveal key={skill.name} delay={i * 0.06}>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-sm font-semibold text-ink">{skill.name}</span>
            <span className="font-display text-sm text-accent">{skill.value}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-paper-dim">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.value}%` }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft"
            />
          </div>
        </Reveal>
      ))}
    </div>
  )
}
