import Seo from './Seo.jsx'
import PageHeader from './PageHeader.jsx'
import Section from './Section.jsx'
import CTABanner from './CTABanner.jsx'
import { servicePages } from '../data/servicePages.js'

// One template for the five service pages. Content lives in data/servicePages.js.
export default function ServicePage({ path, children }) {
  const page = servicePages[path]
  return (
    <>
      <Seo path={path} />
      <PageHeader title={page.title} intro={page.intro} />
      <Section tone="white">
        <h2 className="text-3xl text-ink sm:text-4xl">{page.heading}</h2>
        {page.sequence ? (
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {page.items.map((item, i) => (
              <li key={item.title} className="flex gap-5 border-t-2 border-gold pt-4">
                <span className="font-display text-4xl leading-none text-gold-deep" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-2xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-stone">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {page.items.map((item) => (
              <li key={item.title} className="border-t-2 border-gold pt-4">
                <h3 className="text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-stone">{item.text}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>
      {children}
      <CTABanner title={page.ctaTitle} text={page.ctaText} label={page.ctaLabel} />
    </>
  )
}
