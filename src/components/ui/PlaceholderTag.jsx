// Visible marker so unfinished content is never mistaken for real company content.
export default function PlaceholderTag({ tone = 'light', className = '' }) {
  const colours = tone === 'dark' ? 'border-gold/50 text-gold-light/80' : 'border-gold-text/60 text-gold-text'
  return (
    <span className={`inline-block rounded-full border border-dashed px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] ${colours} ${className}`}>
      Placeholder
    </span>
  )
}
