import { HiOutlineHome, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { contactInfo } from '../data/content'

const iconMap = { home: HiOutlineHome, phone: HiOutlinePhone, mail: HiOutlineMail }

export default function Contact() {
  return (
    <>
      <PageHero title="Contact Me" crumb="Contact" />

      <section className="py-20 sm:py-28">
        <div className="container-px grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="left" className="flex flex-col gap-6">
            {contactInfo.map((info) => {
              const Icon = iconMap[info.icon]
              return (
                <div key={info.title} className="rounded-2xl border border-line bg-white/70 p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-xl text-paper">
                    <Icon />
                  </span>
                  <h4 className="mt-4 font-display text-lg font-semibold text-ink">{info.title}</h4>
                  <p className="mt-1 text-sm text-ink-soft/70">{info.text}</p>
                </div>
              )
            })}
          </Reveal>

          <Reveal direction="right" className="rounded-3xl border border-line bg-white/70 p-8 sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-ink">Send Me a Message</h3>
            <p className="mt-2 text-sm text-ink-soft/70">
              Have a project in mind, or just want to say hello? Fill out the form and I'll get back to you.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
