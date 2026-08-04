import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

export default function NotFound() {
  return (
    <div className="container-page py-28 text-center">
      <p className="font-display text-cyan text-sm mb-4">
        <span className="text-emerald">$</span> curl this-page
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">404: Not Found</h1>
      <p className="mt-4 text-muted">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="font-display inline-flex items-center gap-2 mt-8 rounded-lg bg-cyan text-bg px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
      >
        Back home <HiArrowRight />
      </Link>
    </div>
  )
}
