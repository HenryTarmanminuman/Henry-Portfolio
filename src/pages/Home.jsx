import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiArrowRight } from 'react-icons/hi'
import SectionHeading from '../components/SectionHeading.jsx'
import StatTile from '../components/StatTile.jsx'
import SkillBar from '../components/SkillBar.jsx'
import ExperienceEducation from '../components/ExperienceEducation.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectModal from '../components/ProjectModal.jsx'
import { useState } from 'react'
import { profile, contact, stats, skills, services, projects, venture } from '../data/content.js'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Home() {
  const [active, setActive] = useState(null)
  const featured = projects.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-20 sm:pt-24 sm:pb-28 grid gap-14 lg:grid-cols-2 items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <p className="font-display text-sm text-emerald mb-4">
            <span className="text-cyan">$</span> whoami
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-ink">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="font-display text-cyan mt-3 text-lg">{profile.role}</p>
          <a
            href={venture.url}
            target="_blank"
            rel="noreferrer"
            className="font-display inline-flex items-center gap-2 mt-3 text-sm text-emerald hover:underline"
          >
            {venture.title} @ {venture.company} <HiArrowRight className="rotate-[-45deg]" />
          </a>
          <p className="mt-6 text-muted leading-relaxed max-w-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/portfolio"
              className="font-display inline-flex items-center gap-2 rounded-lg bg-cyan text-bg px-5 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              View my work <HiArrowRight />
            </Link>
            <Link
              to="/contact"
              className="font-display inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-ink hover:border-cyan/50 transition-colors"
            >
              Get in touch
            </Link>
          </div>

          <ul className="mt-10 flex flex-col gap-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <HiOutlinePhone className="text-cyan" /> {contact.phones[0]}
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineMail className="text-cyan" /> {contact.emails[0]}
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineLocationMarker className="text-cyan" /> {profile.location}
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="relative mx-auto max-w-sm w-full"
        >
          <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-cyan/20 to-emerald/10 blur-2xl -z-10" />
          <div className="card-surface rounded-2xl overflow-hidden">
            <img src={profile.photo} alt={profile.name} className="w-full aspect-[4/5] object-cover" />
          </div>
          <div className="card-surface rounded-xl p-4 mt-4 font-display text-xs leading-relaxed text-muted">
            <p><span className="text-emerald">const</span> <span className="text-cyan">dev</span> = {'{'}</p>
            <p className="pl-4">role: <span className="text-emerald">'Web Developer'</span>,</p>
            <p className="pl-4">stack: [<span className="text-emerald">'HTML'</span>, <span className="text-emerald">'CSS'</span>, <span className="text-emerald">'JS'</span>],</p>
            <p className="pl-4">basedIn: <span className="text-emerald">'Ghana'</span>,</p>
            <p>{'}'}</p>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="container-page pb-24">
        <div className="grid gap-5 sm:grid-cols-3">
          {stats.map((s) => (
            <StatTile key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </section>

      {/* About + Skills */}
      <section className="container-page pb-24 grid gap-12 lg:grid-cols-2 items-start">
        <div>
          <SectionHeading eyebrow="About" title="A little about me" />
          <p className="text-muted leading-relaxed">{profile.bioShort}</p>
          <Link
            to="/about"
            className="font-display inline-flex items-center gap-2 mt-6 text-sm text-cyan hover:gap-3 transition-all"
          >
            More about me <HiArrowRight />
          </Link>
        </div>
        <div className="card-surface rounded-xl p-6 sm:p-8 space-y-6">
          {skills.map((s) => (
            <SkillBar key={s.name} name={s.name} level={s.level} />
          ))}
        </div>
      </section>

      {/* Experience / Education */}
      <section className="container-page pb-24">
        <SectionHeading eyebrow="Timeline" title="Experience &amp; education" />
        <ExperienceEducation />
      </section>

      {/* Services */}
      <section className="container-page pb-24">
        <SectionHeading eyebrow="Services" title="What I can help with" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="container-page pb-24">
        <SectionHeading
          eyebrow="Work"
          title="Featured concepts"
          description="A few design and front-end concepts. Full portfolio has more."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} onOpen={setActive} />
          ))}
        </div>
        <Link
          to="/portfolio"
          className="font-display inline-flex items-center gap-2 mt-8 text-sm text-cyan hover:gap-3 transition-all"
        >
          See all work <HiArrowRight />
        </Link>
      </section>

      {/* Process */}
      <section className="container-page pb-24">
        <SectionHeading eyebrow="Process" title="How I work" />
        <ProcessSteps />
      </section>

      {/* CTA */}
      <section className="container-page pb-24">
        <div className="card-surface glow-border rounded-2xl p-10 sm:p-14 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Got a project in mind?
          </h2>
          <p className="mt-3 text-muted max-w-md mx-auto">
            I'm open to new opportunities — reach out and let's talk about it.
          </p>
          <Link
            to="/contact"
            className="font-display inline-flex items-center gap-2 mt-7 rounded-lg bg-cyan text-bg px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Say hello <HiArrowRight />
          </Link>
        </div>
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  )
}
