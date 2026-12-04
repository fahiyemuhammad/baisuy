// Visible marker so unfinished content is never mistaken for real company content.
export default function PlaceholderTag() {
  return (
    <span className="inline-block border border-dashed border-gold-text px-2 py-0.5 text-xs text-gold-text">
      Placeholder
    </span>
  )
}
