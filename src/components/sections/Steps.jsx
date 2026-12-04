import Reveal from '../ui/Reveal.jsx'

// Numbered timeline with a gold spine. Used for "steps" service pages.
export default function Steps({ items }) {
  return (
    <ol className="relative mx-auto max-w-5xl">
      <div aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-1/2" />
      {items.map((item, i) => {
        const right = i % 2 === 1
        return (
          <Reveal as="li" key={item.title} delay={0.05} className="relative grid grid-cols-[3.2rem_1fr] gap-6 pb-12 last:pb-0 md:grid-cols-2 md:gap-20">
            <span className="relative z-10 grid size-[3.2rem] place-items-center rounded-full border border-gold/60 bg-white font-display text-lg text-gold-text shadow-[0_0_0_6px_var(--color-ivory)] md:absolute md:left-1/2 md:top-0 md:-translate-x-1/2">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className={`shadow-soft rounded-3xl border border-line bg-white p-7 lg:p-8 ${right ? 'md:col-start-2' : 'md:col-start-1'}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-text">Step {i + 1}</p>
              <h3 className="mt-2 text-3xl text-ink">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-stone">{item.text}</p>
            </div>
          </Reveal>
        )
      })}
    </ol>
  )
}
