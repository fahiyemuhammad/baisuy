import logoMark from '../assets/images/logo-mark.webp'
import PlaceholderTag from './PlaceholderTag.jsx'

export default function ProjectCard({ project }) {
  const { name, location, status, description, image, imageAlt, placeholder } = project
  return (
    <article className="flex h-full flex-col bg-white">
      <div className="aspect-[4/3] bg-charcoal">
        {image ? (
          <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-white/70">
            <img src={logoMark} alt="" width="120" height="56" className="opacity-60" />
            Project photo needed
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {placeholder && <div className="mb-3"><PlaceholderTag /></div>}
        <h3 className="text-2xl text-ink">{name}</h3>
        <p className="mt-1 text-sm text-gold-text">{location} · {status}</p>
        <p className="mt-3 text-stone">{description}</p>
      </div>
    </article>
  )
}
