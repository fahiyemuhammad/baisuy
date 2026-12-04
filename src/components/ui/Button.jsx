import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[0.82rem] font-semibold uppercase tracking-[0.16em] transition-all duration-500 ease-luxe disabled:pointer-events-none disabled:opacity-60'

const variants = {
  gold: 'bg-gradient-to-r from-gold-deep via-gold to-gold-light text-ink shadow-[0_10px_30px_-12px_rgba(156,116,40,0.6)] hover:shadow-[0_16px_40px_-12px_rgba(156,116,40,0.8)] hover:-translate-y-0.5',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
  dark: 'bg-ink text-gold-light hover:bg-charcoal hover:-translate-y-0.5',
  ghostDark: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-gold-light',
}

// Renders a router Link for internal paths, an <a> for href, or a <button>.
export default function Button({ to, href, variant = 'gold', arrow = true, className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      {/* sheen sweep on hover */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 ease-luxe group-hover:left-[120%] group-hover:opacity-100" />
      <span className="relative">{children}</span>
      {arrow && <ArrowUpRight aria-hidden="true" className="relative size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button className={cls} {...rest}>{content}</button>
}
