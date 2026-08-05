import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ProjectGallery from '../components/ProjectGallery'

export default function Portfolio() {
  return (
    <>
      <PageHero title="Portfolio" crumb="Portfolio" />

      <section className="py-20 sm:py-28">
        <div className="container-px">
          <SectionHeading
            eyebrow="Selected Work"
            title="Our Latest Featured Projects"
            text="Who are in extremely love with eco friendly system."
          />
          <div className="mt-14">
            <ProjectGallery />
          </div>
        </div>
      </section>
    </>
  )
}
