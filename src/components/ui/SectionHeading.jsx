import Reveal from './Reveal.jsx'

// Eyebrow + large serif title + optional lead text. `tone` switches colours for dark sections.
export default function SectionHeading({ eyebrow, title, text, tone = 'light', align = 'left', className = '' }) {
  const dark = tone === 'dark'
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-4xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${center ? 'justify-center' : ''} ${dark ? 'text-gold' : 'text-gold-text'}`}>{eyebrow}</p>
      )}
      <h2 className={`mt-5 text-4xl sm:text-5xl lg:text-[3.8rem] ${dark ? 'text-ivory' : 'text-ink'}`}>{title}</h2>
      {text && <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-ivory/65' : 'text-stone'}`}>{text}</p>}
    </Reveal>
  )
}
