import { HiOutlineDatabase, HiOutlineBookOpen, HiOutlineUsers } from 'react-icons/hi'
import Reveal from './Reveal'

const iconMap = {
  database: HiOutlineDatabase,
  book: HiOutlineBookOpen,
  users: HiOutlineUsers,
}

export default function StatGrid({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-6">
      {stats.map((stat, i) => {
        const Icon = iconMap[stat.icon]
        return (
          <Reveal key={stat.label} delay={i * 0.08} className="rounded-2xl border border-line bg-white/60 p-4 text-center sm:p-6">
            <Icon className="mx-auto text-2xl text-accent" />
            <p className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">{stat.value}</p>
            <p className="mt-1 text-xs text-ink-soft/70 sm:text-sm">{stat.label}</p>
          </Reveal>
        )
      })}
    </div>
  )
}
