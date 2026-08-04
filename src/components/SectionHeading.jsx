export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {eyebrow && (
        <p className="font-display text-xs uppercase tracking-[0.2em] text-cyan mb-3">
          <span className="text-emerald">// </span>
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">{title}</h2>
      {description && <p className="mt-3 text-muted leading-relaxed">{description}</p>}
    </div>
  )
}
