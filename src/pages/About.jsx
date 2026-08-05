import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import StatGrid from '../components/StatGrid'
import SkillBars from '../components/SkillBars'
import Testimonials from '../components/Testimonials'
import ProfileFacts from '../components/ProfileFacts'
import { profile, stats, skills, testimonials } from '../data/content'
import { portrait } from '../data/images'

export default function About() {
  return (
    <>
      <PageHero title="About Me" crumb="About" />

      <section className="py-20 sm:py-28">
        <div className="container-px grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal direction="left" className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/15 to-accent-soft/10 blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] border border-line">
              <img src={portrait} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>

          <Reveal direction="right">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{profile.greeting}</span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{profile.name}</h2>
            <p className="mt-1 font-display text-lg italic text-accent">{profile.role}</p>
            <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-ink-soft/80">
              {profile.aboutIntro}
            </p>
            <div className="mt-8">
              <ProfileFacts />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-dim/60 py-20 sm:py-28">
        <div className="container-px grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">About Myself</span>
            <p className="mt-4 text-balance font-display text-2xl leading-snug text-ink sm:text-3xl">
              {profile.aboutBioFull}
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
