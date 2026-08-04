import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import { services } from '../data/content.js'

export default function Services() {
  return (
    <div className="container-page py-16 sm:py-20">
      <p className="font-display text-sm text-emerald mb-3">
        <span className="text-cyan">$</span> ls services/
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-14">Services</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-24">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>

      <SectionHeading eyebrow="Process" title="How I work" />
      <ProcessSteps />

      <div className="card-surface glow-border rounded-2xl p-10 sm:p-14 text-center mt-24">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          Need one of these for your project?
        </h2>
        <p className="mt-3 text-muted max-w-md mx-auto">Tell me a bit about what you're building.</p>
        <Link
          to="/contact"
          className="font-display inline-flex items-center gap-2 mt-7 rounded-lg bg-cyan text-bg px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Get in touch <HiArrowRight />
        </Link>
      </div>
    </div>
  )
}
