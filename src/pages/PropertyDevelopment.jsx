import ServicePage from './ServicePage.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ProjectCard from '../components/sections/ProjectCard.jsx'
import { ongoingDevelopments } from '../data/projects.js'

export default function PropertyDevelopment() {
  return (
    <ServicePage slug="property-development">
      <section className="border-t border-line bg-white py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Now building" title="Ongoing developments." />
          {ongoingDevelopments.length === 0 ? (
            <p className="mt-8 text-lg text-stone">No developments are listed at the moment. Contact us to ask about current work.</p>
          ) : (
            <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {ongoingDevelopments.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.12}><ProjectCard project={p} /></Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </ServicePage>
  )
}
