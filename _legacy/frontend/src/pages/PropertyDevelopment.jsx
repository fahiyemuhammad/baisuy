import ServicePage from '../components/ServicePage.jsx'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { ongoingDevelopments } from '../data/projects.js'

export default function PropertyDevelopment() {
  return (
    <ServicePage path="/property-development">
      <Section>
        <h2 className="text-3xl text-ink sm:text-4xl">Ongoing developments</h2>
        {ongoingDevelopments.length === 0 ? (
          <p className="mt-4 text-stone">No developments are listed at the moment. Contact us to ask about current work.</p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {ongoingDevelopments.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}
      </Section>
    </ServicePage>
  )
}
