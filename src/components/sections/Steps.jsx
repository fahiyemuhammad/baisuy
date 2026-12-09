import Reveal from '../ui/Reveal.jsx'

// Numbered timeline with a gold spine. Used for "steps" service pages.
export default function Steps({ items }) {
  return (
    <ol className="relative mx-auto max-w-5xl">
      <div aria-hidden="true" className="absolute bottom-6 left-[1.3rem] top-6 w-px sm:left-[1.6rem] bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-1/2" />
      {items.map((item, i) => {
        const right = i % 2 === 1
        return (
          <Reveal as="li" key={item.title} delay={0.05} className="relative grid grid-cols-[2.6rem_minmax(0,1fr)] gap-3.5 pb-8 last:pb-0 sm:grid-cols-[3.2rem_minmax(0,1fr)] sm:gap-6 sm:pb-12 md:grid-cols-2 md:gap-20">
            <span className="relative z-10 grid size-[2.6rem] place-items-center rounded-full border border-gold/60 bg-white font-display text-base sm:size-[3.2rem] sm:text-lg text-gold-text shadow-[0_0_0_6px_var(--color-ivory)] md:absolute md:left-1/2 md:top-0 md:-translate-x-1/2">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className={`shadow-soft rounded-3xl border border-line bg-white p-5 sm:p-7 lg:p-8 ${right ? 'md:col-start-2' : 'md:col-start-1'}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-text">Step {i + 1}</p>
              <h3 className="mt-2 text-2xl text-ink sm:text-3xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-stone">{item.text}</p>
            </div>
          </Reveal>
        )
      })}
    </ol>
  )
}
