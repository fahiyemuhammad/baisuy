import PlaceholderTag from './PlaceholderTag.jsx'

export default function TeamCard({ member }) {
  const { name, role, image, imageAlt, placeholder } = member
  return (
    <article>
      <div className="aspect-[4/5] bg-charcoal">
        {image ? (
          <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-white/70">Photo needed</div>
        )}
      </div>
      {placeholder && <div className="mt-3"><PlaceholderTag /></div>}
      <h3 className="mt-3 text-2xl text-ink">{name}</h3>
      <p className="text-stone">{role}</p>
    </article>
  )
}
