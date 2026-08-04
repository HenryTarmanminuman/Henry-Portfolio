import { HiOutlineCode, HiOutlineColorSwatch, HiOutlineSupport } from 'react-icons/hi'

const icons = {
  code: HiOutlineCode,
  design: HiOutlineColorSwatch,
  support: HiOutlineSupport,
}

export default function ServiceCard({ icon, title, description }) {
  const Icon = icons[icon] ?? HiOutlineCode
  return (
    <div className="card-surface glow-border rounded-xl p-7 h-full">
      <div className="h-11 w-11 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-cyan mb-5">
        <Icon size={22} />
      </div>
      <h3 className="font-display text-lg font-semibold text-ink mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </div>
  )
}
