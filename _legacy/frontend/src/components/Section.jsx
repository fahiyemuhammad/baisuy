export default function Section({ children, tone = 'light', className = '' }) {
  const tones = { light: 'bg-bone text-charcoal', white: 'bg-white text-charcoal', dark: 'bg-ink text-white' }
  return (
    <section className={`${tones[tone]} ${className}`}>
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">{children}</div>
    </section>
  )
}
