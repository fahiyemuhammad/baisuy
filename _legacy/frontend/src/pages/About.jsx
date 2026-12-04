import Seo from '../components/Seo.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Section from '../components/Section.jsx'
import TeamCard from '../components/TeamCard.jsx'
import PlaceholderTag from '../components/PlaceholderTag.jsx'
import CTABanner from '../components/CTABanner.jsx'
import { about } from '../data/about.js'
import { team } from '../data/team.js'

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHeader title="About Baisuy Properties Developers" intro={about.intro} />

      <Section tone="white">
        <h2 className="text-3xl text-ink sm:text-4xl">Company profile</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-charcoal">{about.profile}</p>
        <div className="mt-3"><PlaceholderTag /></div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl text-ink sm:text-4xl">Vision</h2>
            <p className="mt-4 max-w-prose text-lg text-charcoal">{about.vision}</p>
            <div className="mt-3"><PlaceholderTag /></div>
          </div>
          <div>
            <h2 className="text-3xl text-ink sm:text-4xl">Mission</h2>
            <p className="mt-4 max-w-prose text-lg text-charcoal">{about.mission}</p>
            <div className="mt-3"><PlaceholderTag /></div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <h2 className="text-3xl text-ink sm:text-4xl">Values</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {about.values.map((v, i) => (
            <div key={i} className="border-t-2 border-gold pt-4">
              <h3 className="text-2xl text-ink">{v.title}</h3>
              <p className="mt-2 text-stone">{v.text}</p>
              <div className="mt-3"><PlaceholderTag /></div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-3xl text-ink sm:text-4xl">Our team</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => <TeamCard key={m.id} member={m} />)}
        </div>
      </Section>

      <CTABanner />
    </>
  )
}
