import PlaceholderTag from '../ui/PlaceholderTag.jsx'
import logoMark from '../../assets/images/logo-mark-transparent.webp'

export default function TeamCard({ member }) {
  const { name, role, image, placeholder } = member
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-sand">
        {image ? (
          <img src={image} alt={`${name}, ${role}`} loading="lazy" className="size-full object-cover grayscale transition-all duration-[1.2s] ease-luxe group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <div className="grain relative grid size-full place-items-center bg-gradient-to-br from-white to-sand">
            <div aria-hidden="true" className="blueprint absolute inset-0" />
            <img src={logoMark} alt="" width="120" height="56" className="logo-on-light relative w-28 opacity-50" />
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-deep to-gold-light transition-transform duration-700 ease-luxe group-hover:scale-x-100" />
      </div>
      {placeholder && <div className="mt-4"><PlaceholderTag /></div>}
      <h3 className="mt-3 text-2xl text-ink">{name}</h3>
      <p className="text-sm uppercase tracking-[0.16em] text-gold-text">{role}</p>
    </article>
  )
}
