import { Eye, Target } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/sections/PageHero.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import PlaceholderTag from '../components/ui/PlaceholderTag.jsx'
import TeamCard from '../components/sections/TeamCard.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'
import { about } from '../data/about.js'
import { team } from '../data/team.js'
import logoFull from '../assets/images/logo-full-transparent.webp'

function Statement({ icon: Icon, label, item, delay }) {
  return (
    <Reveal delay={delay} className="border-gold-hair grain shadow-soft relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-14 [--card-bg:#fff]">
      <div aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full bg-gold/15 blur-3xl" />
      <span className="relative grid size-12 place-items-center rounded-2xl sm:size-14 border border-gold/40 bg-sand text-gold-text">
        <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
      </span>
      <p className="eyebrow relative mt-8 text-gold-text sm:mt-10">{label}</p>
      <p className="relative mt-4 font-display text-2xl font-light leading-snug text-ink sm:mt-5 sm:text-3xl lg:text-4xl">{item.text}</p>
      {item.placeholder && <PlaceholderTag className="relative mt-6" />}
    </Reveal>
  )
}

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHero crumb="About" eyebrow="Who we are" title={<>Built on trust, <em className="text-gold-metal">delivered with care.</em></>} intro={about.intro} />

      {/* Profile */}
      <section className="bg-ivory section-y">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="relative">
            <div className="grain shadow-soft relative mx-auto aspect-[4/3] max-w-xl overflow-hidden rounded-[1.5rem] sm:aspect-square sm:rounded-[2rem] border border-line bg-gradient-to-b from-white to-sand">
              <div aria-hidden="true" className="blueprint absolute inset-0" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gold/20 to-transparent" />
              <img src={logoFull} alt={`${about.intro.split(' is ')[0]} logo`} width="480" height="384" loading="lazy" className="logo-on-light absolute inset-0 m-auto w-2/3 sm:w-3/4" />
            </div>
            <div aria-hidden="true" className="absolute -bottom-5 -right-2 -z-0 hidden h-2/3 w-2/3 rounded-[2rem] border border-gold/40 lg:block" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Company profile" title="Who we are." />
            <Reveal>
              <p className="mt-6 text-base leading-relaxed text-charcoal sm:mt-8 sm:text-lg">{about.profile.text}</p>
              {about.profile.placeholder && <PlaceholderTag className="mt-5" />}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-white section-y">
        <div className="container-x grid gap-4 sm:gap-6 lg:grid-cols-2">
          <Statement icon={Eye} label="Our vision" item={about.vision} />
          <Statement icon={Target} label="Our mission" item={about.mission} delay={0.12} />
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory section-y">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our values" title="What guides our work." />
          <ul className="mt-10 sm:mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="group grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-3 bg-white px-5 py-6 transition-colors duration-500 hover:bg-sand sm:block sm:p-8 lg:p-10 xl:p-12">
                <span className="font-display text-4xl font-light leading-none text-gold/60 transition-colors group-hover:text-gold-text sm:text-6xl">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-2xl text-ink sm:mt-6">{v.title}</h3>
                <p className="col-start-2 mt-2 leading-relaxed text-stone">{v.text}</p>
                {v.placeholder && <PlaceholderTag className="col-start-2 mt-4 justify-self-start" />}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Our team" title="The people behind the work." />
          <div className="swipe-row mt-10 sm:mt-16">
            {team.map((m, i) => (
              <Reveal key={m.id} delay={i * 0.1}><TeamCard member={m} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
