import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiArrowRight } from 'react-icons/hi'
import SectionHeading from '../components/SectionHeading.jsx'
import StatTile from '../components/StatTile.jsx'
import SkillBar from '../components/SkillBar.jsx'
import ExperienceEducation from '../components/ExperienceEducation.jsx'
import { profile, contact, stats, skills, venture } from '../data/content.js'

export default function About() {
  return (
    <div className="container-page py-16 sm:py-20">
      <p className="font-display text-sm text-emerald mb-3">
        <span className="text-cyan">$</span> cat about.md
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-14">About Me</h1>

      <div className="grid gap-12 lg:grid-cols-[320px_1fr] items-start mb-24">
        <div className="card-surface rounded-2xl overflow-hidden mx-auto max-w-xs w-full">
          <img src={profile.photo} alt={profile.name} className="w-full aspect-[4/5] object-cover" />
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-ink">{profile.name}</h2>
          <p className="font-display text-cyan mt-1">{profile.role}</p>
          <a
            href={venture.url}
            target="_blank"
            rel="noreferrer"
            className="font-display inline-flex items-center gap-2 mt-2 text-sm text-emerald hover:underline"
          >
            {venture.title} @ {venture.company} <HiArrowRight className="rotate-[-45deg]" />
          </a>
          <p className="mt-5 text-muted leading-relaxed">{profile.bioLong}</p>

          <ul className="mt-6 flex flex-col gap-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <HiOutlinePhone className="text-cyan" /> {contact.phones.join(' / ')}
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineMail className="text-cyan" /> {contact.emails.join(' / ')}
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineLocationMarker className="text-cyan" /> {contact.addressLines.join(', ')}
            </li>
          </ul>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3 mb-24">
        {stats.map((s) => (
          <StatTile key={s.label} value={s.value} label={s.label} />
        ))}
      </div>

      <div className="grid gap-12 lg:grid-cols-2 items-start mb-24">
        <div>
          <SectionHeading eyebrow="Myself" title="What drives me" />
          <p className="text-muted leading-relaxed">{profile.bioShort}</p>
        </div>
        <div className="card-surface rounded-xl p-6 sm:p-8 space-y-6">
          {skills.map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} />
          ))}
        </div>
      </div>

      <div>
        <SectionHeading eyebrow="Timeline" title="Experience &amp; education" />
        <ExperienceEducation />
      </div>
    </div>
  )
}
