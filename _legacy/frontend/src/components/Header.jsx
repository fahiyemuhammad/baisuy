import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/navigation.js'
import logoMark from '../assets/images/logo-mark.webp'

const linkClass = ({ isActive }) =>
  `text-[0.82rem] tracking-wide transition-colors ${
    isActive ? 'text-gold-light' : 'text-white/80 hover:text-gold-light'
  }`

export default function Header() {
  // The menu counts as open only on the page it was opened from, so it closes on any route change.
  const [openPath, setOpenPath] = useState(null)
  const { pathname } = useLocation()
  const open = openPath === pathname
  const setOpen = (value) => setOpenPath(value ? pathname : null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpenPath(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-ink border-b border-gold-deep/40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoMark} alt="" width="84" height="39" className="h-10 w-auto" />
          <span className="leading-none">
            <span className="block font-display text-2xl font-semibold text-gold-light">Baisuy</span>
            <span className="block text-[0.65rem] tracking-[0.2em] text-gold/90">PROPERTIES DEVELOPERS</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:flex items-center gap-6">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="xl:hidden p-2 text-gold-light"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="xl:hidden border-t border-gold-deep/40 bg-ink">
          <ul className="mx-auto max-w-7xl px-5 py-3">
            {navLinks.map((l) => (
              <li key={l.to} className="border-b border-white/10 last:border-0">
                <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `block py-3 text-base ${isActive ? 'text-gold-light' : 'text-white/85'}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
