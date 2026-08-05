import { useState } from 'react'
import { FaFacebookF, FaTwitter, FaDribbble, FaBehance } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import { footer, profile } from '../data/content'
import Reveal from './Reveal'

const iconMap = {
  facebook: FaFacebookF,
  twitter: FaTwitter,
  dribbble: FaDribbble,
  behance: FaBehance,
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-ink text-paper">
      <div className="container-px grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h3 className="font-display text-xl font-semibold">{footer.aboutTitle}</h3>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">{footer.aboutText}</p>
          <p className="mt-6 text-sm text-paper/40">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4">
          <h3 className="font-display text-xl font-semibold">{footer.newsletterTitle}</h3>
          <p className="mt-4 text-sm text-paper/60">{footer.newsletterText}</p>
          <form onSubmit={handleSubmit} className="mt-5 flex max-w-sm overflow-hidden rounded-full border border-paper/20 bg-paper/5">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full bg-transparent px-4 py-3 text-sm text-paper placeholder:text-paper/40 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid w-12 shrink-0 place-items-center bg-accent text-paper transition-colors hover:bg-accent-soft hover:text-ink"
            >
              <HiArrowRight />
            </button>
          </form>
          {subscribed && <p className="mt-3 text-xs text-accent-soft">Thanks — you're on the list!</p>}
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-3">
          <h3 className="font-display text-xl font-semibold">{footer.followTitle}</h3>
          <p className="mt-4 text-sm text-paper/60">{footer.followText}</p>
          <div className="mt-5 flex gap-3">
            {footer.socials.map((s) => {
              const Icon = iconMap[s.icon]
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-accent hover:bg-accent hover:text-paper"
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
