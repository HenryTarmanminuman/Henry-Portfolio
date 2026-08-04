import { Link } from 'react-router-dom'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi'
import { profile, contact, navLinks } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="container-page py-14 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold text-ink mb-3">
            <span className="text-cyan">&lt;</span>Henry<span className="text-emerald">/&gt;</span>
          </p>
          <p className="text-sm text-muted leading-relaxed max-w-xs">{profile.bioShort}</p>
        </div>

        <div>
          <p className="font-display text-xs uppercase tracking-widest text-muted mb-4">Navigate</p>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted hover:text-cyan transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-xs uppercase tracking-widest text-muted mb-4">Contact</p>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <HiOutlineMail className="text-cyan shrink-0" />
              <a href={`mailto:${contact.emails[0]}`} className="hover:text-ink transition-colors">
                {contact.emails[0]}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <HiOutlinePhone className="text-cyan shrink-0" />
              <a href={`tel:${contact.phones[0].replace(/\s/g, '')}`} className="hover:text-ink transition-colors">
                {contact.phones[0]}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineLocationMarker className="text-cyan shrink-0" />
              <span>{contact.addressLines[0]}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page py-5 text-xs text-muted flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="font-display">Built with React &amp; Tailwind</span>
        </div>
      </div>
    </footer>
  )
}
