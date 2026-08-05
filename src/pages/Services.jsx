import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ServicesGrid from '../components/ServicesGrid'
import Testimonials from '../components/Testimonials'
import { services, servicesIntro, testimonials } from '../data/content'

const allServices = [...services, ...services]

export default function Services() {
  return (
    <>
      <PageHero title="Services" crumb="Services" />

      <section className="py-20 sm:py-28">
        <div className="container-px">
          <SectionHeading eyebrow="What I Do" title={servicesIntro.title} text={servicesIntro.text} />
          <div className="mt-14">
            <ServicesGrid services={allServices} />
          </div>
        </div>
      </section>

      <section className="bg-paper-dim/60 py-20 sm:py-28">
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
