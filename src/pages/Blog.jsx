import { Link } from 'react-router-dom'
import { HiOutlineDocumentText, HiArrowRight } from 'react-icons/hi'

export default function Blog() {
  return (
    <div className="container-page py-16 sm:py-20">
      <p className="font-display text-sm text-emerald mb-3">
        <span className="text-cyan">$</span> ls blog/
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-14">Blog</h1>

      <div className="card-surface rounded-2xl p-14 text-center max-w-xl mx-auto">
        <div className="mx-auto h-14 w-14 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-cyan mb-6">
          <HiOutlineDocumentText size={26} />
        </div>
        <h2 className="font-display text-xl font-semibold text-ink">No posts yet</h2>
        <p className="mt-3 text-muted leading-relaxed">
          I haven't published anything here yet, but I'm working on it. Check back soon, or get in
          touch if you'd like to hear about a specific project.
        </p>
        <Link
          to="/contact"
          className="font-display inline-flex items-center gap-2 mt-7 text-sm text-cyan hover:gap-3 transition-all"
        >
          Get in touch <HiArrowRight />
        </Link>
      </div>
    </div>
  )
}
