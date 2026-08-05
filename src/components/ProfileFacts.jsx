import { HiOutlineCalendar, HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi'
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data/content'

const socialIcon = { facebook: FaFacebookF, twitter: FaTwitter, linkedin: FaLinkedinIn }

export default function ProfileFacts({ light = false }) {
  const facts = [
    { icon: HiOutlineCalendar, text: profile.date },
    { icon: HiOutlinePhone, text: profile.phone },
    { icon: HiOutlineMail, text: profile.email },
    { icon: HiOutlineLocationMarker, text: profile.location },
  ]

  return (
    <div>
      <ul className="flex flex-col gap-3">
        {facts.map(({ icon: Icon, text }) => (
          <li key={text} className={`flex items-center gap-3 text-sm ${light ? 'text-paper/75' : 'text-ink-soft/80'}`}>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                light ? 'bg-paper/10 text-accent-soft' : 'bg-paper-dim text-accent'
              }`}
            >
              <Icon size={16} />
            </span>
            {text}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-3">
        {profile.socials.map((s) => {
          const Icon = socialIcon[s.icon]
          return (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
                light
                  ? 'border-paper/20 text-paper/80 hover:border-accent hover:bg-accent hover:text-paper'
                  : 'border-line text-ink-soft hover:border-accent hover:bg-accent hover:text-paper'
              }`}
            >
              <Icon size={15} />
            </a>
          )
        })}
      </div>
    </div>
  )
}
