import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import { allPages } from '../../data/navigation.js'
import { services } from '../../data/services.js'
import { company } from '../../data/company.js'
import logoFull from '../../assets/images/logo-full-transparent.webp'

const year = new Date().getFullYear()

function ContactLine({ icon: Icon, href, children }) {
  const inner = (
    <>
      <Icon className="mt-0.5 size-4 shrink-0 text-gold-text" aria-hidden="true" />
      <span>{children}</span>
    </>
  )
  return (
    <li>
      {href ? (
        <a href={href} className="flex gap-3 transition-colors hover:text-ink">{inner}</a>
      ) : (
        <span className="flex gap-3">{inner}</span>
      )}
    </li>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-white text-stone">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />

      <div className="container-x relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src={logoFull} alt={`${company.name} logo`} width="480" height="384" loading="lazy" className="logo-on-light -ml-4 h-36 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Property development, construction, project management and contract management, from planning to handover.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="eyebrow text-gold-text">Explore</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {allPages.filter((p) => !services.some((s) => s.to === p.to)).map((l) => (
              <li key={l.to}><Link to={l.to} className="transition-colors hover:text-ink">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="eyebrow text-gold-text">Services</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.to}><Link to={s.to} className="transition-colors hover:text-ink">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-gold-text">Contact</h2>
          <ul className="mt-6 space-y-4 text-sm">
            <ContactLine icon={Phone} href={company.phoneHref}>{company.phone}</ContactLine>
            <ContactLine icon={Mail} href={company.emailHref}>{company.email}</ContactLine>
            <ContactLine icon={MapPin}>{company.address}</ContactLine>
          </ul>
          <Link to="/contact" className="group mt-8 inline-flex items-center gap-2 font-display text-2xl text-ink hover:text-gold-text">
            Start a project
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* oversized wordmark */}
      <div aria-hidden="true" className="relative select-none overflow-hidden">
        <p className="text-gold-metal -mb-[0.18em] text-center font-display text-[22vw] font-semibold leading-none opacity-15">BAISUY</p>
      </div>

      <div className="relative border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-stone/80 sm:flex-row">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>Planning · Building · Handover</p>
        </div>
      </div>
    </footer>
  )
}
