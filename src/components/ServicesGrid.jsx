import { HiOutlineOfficeBuilding, HiOutlineTemplate, HiOutlinePencilAlt } from 'react-icons/hi'
import Reveal from './Reveal'

const iconMap = {
  city: HiOutlineOfficeBuilding,
  skyline: HiOutlineTemplate,
  sketch: HiOutlinePencilAlt,
}

export default function ServicesGrid({ services }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, i) => {
        const Icon = iconMap[service.icon]
        return (
          <Reveal key={`${service.title}-${i}`} delay={(i % 3) * 0.08}>
            <div className="group h-full rounded-2xl border border-line bg-white/70 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-ink/5">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-ink text-2xl text-paper transition-colors duration-300 group-hover:bg-accent">
                <Icon />
              </div>
              <h4 className="mt-6 font-display text-xl font-semibold text-ink">{service.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">{service.text}</p>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
