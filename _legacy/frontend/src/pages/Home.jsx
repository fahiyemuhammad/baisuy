import Seo from '../components/Seo.jsx'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CTABanner from '../components/CTABanner.jsx'
import { services } from '../data/services.js'
import { projects } from '../data/projects.js'
import { about } from '../data/about.js'
import logoMark from '../assets/images/logo-mark.webp'

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <div className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <h1 className="text-5xl text-gold-light sm:text-6xl lg:text-7xl">
              Your property development and construction partner
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              Baisuy Properties Developers offers property development, construction, project management and contract management. Tell us about your project and request a quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact">Request a quote</Button>
              <Button to="/property-development" variant="outline">See our services</Button>
            </div>
          </div>
          <img
            src={logoMark}
            alt="Baisuy Properties Developers logo: three gold buildings above a curved line"
            width="450"
            height="210"
            fetchPriority="high"
            className="mx-auto w-full max-w-md lg:max-w-none"
          />
        </div>
      </div>

      <Section tone="white">
        <div className="grid gap-8 lg:grid-cols-3">
          <h2 className="text-4xl text-ink">About Baisuy</h2>
          <div className="lg:col-span-2">
            <p className="max-w-prose text-lg leading-relaxed text-charcoal">{about.intro}</p>
            <div className="mt-6"><Button to="/about" variant="dark">About the company</Button></div>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="text-4xl text-ink">What we do</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} {...s} />)}
        </div>
      </Section>

      <Section tone="dark">
        <h2 className="text-4xl text-gold-light">Featured projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </Section>

      <CTABanner />
    </>
  )
}
