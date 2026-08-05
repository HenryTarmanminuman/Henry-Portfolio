import { motion } from 'framer-motion'
import { HiArrowDown, HiOutlineMail } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import StatGrid from '../components/StatGrid'
import SkillBars from '../components/SkillBars'
import ExperienceTabs from '../components/ExperienceTabs'
import ServicesGrid from '../components/ServicesGrid'
import ProjectGallery from '../components/ProjectGallery'
import Testimonials from '../components/Testimonials'
import ProfileFacts from '../components/ProfileFacts'
import { profile, stats, skills, experience, education, services, servicesIntro, testimonials } from '../data/content'
import { portrait } from '../data/images'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-ink pb-20 pt-32 text-paper sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent/25 blur-[130px]" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent-soft/15 blur-[130px]" />
        </div>

        <div className="container-px relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-soft"
            >
              {profile.greeting}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-xl italic text-accent-soft sm:text-2xl"
            >
              {profile.role}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-lg text-balance text-base leading-relaxed text-paper/70"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <ProfileFacts light />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent-soft hover:text-ink"
              >
                <HiOutlineMail /> Get In Touch
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-accent hover:text-accent-soft"
              >
                View My Work <HiArrowDown className="-rotate-90" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/40 to-accent-soft/10 blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] border border-paper/10 bg-paper/5">
              <img src={portrait} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About + skills */}
      <section className="py-20 sm:py-28">
        <div className="container-px grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">About Myself</span>
            <p className="mt-4 text-balance font-display text-2xl leading-snug text-ink sm:text-3xl">
              {profile.aboutBioHome}
            </p>
            <div className="mt-10">
              <StatGrid stats={stats} />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <h3 className="font-display text-2xl font-semibold text-ink">Tools I Work With</h3>
            <div className="mt-8">
              <SkillBars skills={skills} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experience / Education */}
      <section className="bg-paper-dim/60 py-20 sm:py-28">
        <div className="container-px grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            align="left"
            eyebrow="Journey"
            title="Where I've grown"
            text="A quick look at the roles and studies that have shaped how I build for the web."
          />
          <ExperienceTabs experience={experience} education={education} />
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 sm:py-28">
        <div className="container-px">
          <SectionHeading eyebrow="What I Do" title={servicesIntro.title} text={servicesIntro.text} />
          <div className="mt-14">
            <ServicesGrid services={services} />
          </div>
          <Reveal className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View All Services
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Projects preview */}
      <section className="bg-paper-dim/60 py-20 sm:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="Selected Work"
            title="Our Latest Featured Projects"
            text="Who are in extremely love with eco friendly system."
          />
          <div className="mt-14">
            <ProjectGallery />
          </div>
          <Reveal className="mt-12 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent"
            >
              View Full Portfolio
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28">
        <div className="container-px">
          <SectionHeading eyebrow="Kind Words" title="Testimonials" />
          <div className="mt-14">
            <Testimonials testimonials={testimonials} />
          </div>
        </div>
      </section>
    </>
  )
}
