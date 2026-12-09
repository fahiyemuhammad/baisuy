import { Check } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'

// Cards with a check mark, number and text. Used for "grid" service pages.
export default function FeatureGrid({ items }) {
  const cols = items.length % 3 === 0 ? 'lg:grid-cols-3' : items.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
  return (
    <ul className={`grid gap-4 sm:gap-5 md:grid-cols-2 ${cols}`}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 0.08} className="group relative overflow-hidden shadow-soft rounded-3xl border border-line bg-white p-6 transition-all duration-700 ease-luxe hover:-translate-y-1 hover:border-gold/50 sm:p-8 lg:p-10">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold to-gold-light transition-transform duration-700 ease-luxe group-hover:scale-x-100" />
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-full border border-gold/40 bg-sand text-gold-text">
              <Check className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-display text-4xl font-light text-ink/10">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <h3 className="mt-6 text-2xl text-ink sm:mt-10 sm:text-[1.75rem]">{item.title}</h3>
          <p className="mt-3 leading-relaxed text-stone">{item.text}</p>
        </Reveal>
      ))}
    </ul>
  )
}
