import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, align = 'center', light = false }) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <Reveal className={`flex flex-col gap-4 ${alignClass} max-w-2xl`}>
      {eyebrow && (
        <span
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? 'text-accent-soft' : 'text-accent'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-balance text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-paper' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`text-balance text-base leading-relaxed sm:text-lg ${light ? 'text-paper/70' : 'text-ink-soft/80'}`}>
          {text}
        </p>
      )}
    </Reveal>
  )
}
