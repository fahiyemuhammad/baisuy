import Seo from '../components/Seo.jsx'
import PageHero from '../components/sections/PageHero.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import FeatureGrid from '../components/sections/FeatureGrid.jsx'
import Steps from '../components/sections/Steps.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import ServiceCard from '../components/sections/ServiceCard.jsx'
import { getService, services } from '../data/services.js'

// One template for every service page. Content lives in data/services.js.
// `children` lets a page add its own sections (e.g. ongoing developments).
export default function ServicePage({ slug, children }) {
  const s = getService(slug)
  const others = services.filter((o) => o.slug !== slug).slice(0, 3)
  const Icon = s.icon
  return (
    <>
      <Seo path={s.to} />
      <PageHero crumb={s.title} eyebrow={s.title} title={s.headline} intro={s.intro}>
        <div className="mt-8 grid size-14 place-items-center sm:mt-12 sm:size-16 rounded-2xl border border-gold/40 bg-white text-gold-text shadow-soft">
          <Icon className="size-7" strokeWidth={1.3} aria-hidden="true" />
        </div>
      </PageHero>

      <section className={`bg-ivory section-y`}>
        <div className="container-x">
          <SectionHeading align={s.layout === 'steps' ? 'center' : 'left'} eyebrow="Overview" title={s.heading} className="mb-10 sm:mb-16" />
          {s.layout === 'steps' ? <Steps items={s.items} /> : <FeatureGrid items={s.items} />}
        </div>
      </section>

      {children}

      <section className="relative overflow-hidden border-t border-line bg-white section-y">
        <div className="container-x relative">
          <SectionHeading eyebrow="Explore more" title="Other services" />
          {/* swipeable on phones and tablets, a three-column grid on desktop */}
          <div className="swipe-row mt-8 sm:mt-14">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.1}>
                <ServiceCard service={o} index={services.indexOf(o)} className="sm:min-h-[19rem]" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner {...(s.cta ?? {})} />
    </>
  )
}
