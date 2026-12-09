import { MapPin } from 'lucide-react'
import PlaceholderTag from '../ui/PlaceholderTag.jsx'
import Skyline from '../ui/Skyline.jsx'

// Project / development card. Shows the photo if one is set, otherwise a branded artwork panel.
export default function ProjectCard({ project }) {
  const { id, name, category, location, status, description, image, imageAlt, placeholder } = project
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-sand">
        {image ? (
          <img src={image} alt={imageAlt} loading="lazy" className="size-full object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-105" />
        ) : (
          <div className="grain relative size-full bg-gradient-to-b from-white via-sand to-[#efe3c8]">
            <div aria-hidden="true" className="blueprint absolute inset-0" />
            <Skyline id={`pc-${id}`} animate={false} className="absolute inset-x-6 bottom-10 transition-transform duration-[1.2s] ease-luxe group-hover:scale-105" />
            <p className="absolute inset-x-0 top-1/3 text-center text-[0.65rem] uppercase tracking-[0.3em] text-stone/60">Photo to come</p>
          </div>
        )}
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          {category && <span className="rounded-full bg-white/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink backdrop-blur">{category}</span>}
          {status && <span className="rounded-full bg-ink px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold-light">{status}</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5 sm:pt-6">
        {placeholder && <div className="mb-3"><PlaceholderTag /></div>}
        <h3 className="text-2xl text-ink sm:text-3xl">{name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-gold-text">
          <MapPin className="size-3.5" aria-hidden="true" /> {location}
        </p>
        <p className="mt-3 leading-relaxed text-stone">{description}</p>
      </div>
    </article>
  )
}
