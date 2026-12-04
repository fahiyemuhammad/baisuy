import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

// White service card with a gold glow on hover.
export default function ServiceCard({ service, index, className = '' }) {
  const { icon: Icon, title, summary, to } = service
  return (
    <Link
      to={to}
      className={`group shadow-soft relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-8 transition-all duration-700 ease-luxe hover:-translate-y-1 hover:border-gold/50 lg:p-10 ${className}`}
    >
      <div aria-hidden="true" className="absolute -right-20 -top-20 size-60 rounded-full bg-gold/0 blur-3xl transition-colors duration-700 group-hover:bg-gold/20" />
      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl border border-gold/30 bg-sand text-gold-text transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
        </span>
        <span className="font-display text-5xl font-light text-ink/10 transition-colors duration-500 group-hover:text-gold/60">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="relative mt-auto pt-14 text-3xl text-ink lg:text-[2rem]">{title}</h3>
      <p className="relative mt-3 max-w-md leading-relaxed text-stone">{summary}</p>
      <span className="relative mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
        Explore
        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
      </span>
    </Link>
  )
}
