import { Link } from 'react-router-dom'
import { navLinks } from '../data/navigation.js'
import { company } from '../data/company.js'
import logoFull from '../assets/images/logo-full.webp'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div>
          <img src={logoFull} alt={`${company.name} logo`} width="480" height="384" className="h-40 w-auto" loading="lazy" />
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-xl text-gold-light">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold-light">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl text-gold-light">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{company.phoneHref ? <a href={company.phoneHref} className="hover:text-gold-light">{company.phone}</a> : company.phone}</li>
            <li>{company.emailHref ? <a href={company.emailHref} className="hover:text-gold-light">{company.email}</a> : company.email}</li>
            <li>{company.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/55">
        © {year} {company.name}. All rights reserved.
      </div>
    </footer>
  )
}
