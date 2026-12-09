import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { navLinks } from '../../data/navigation.js'
import { company } from '../../data/company.js'
import Button from '../ui/Button.jsx'
import logoMark from '../../assets/images/logo-mark-transparent.webp'

function Logo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5 min-[400px]:gap-3" aria-label={`${company.name}, home`}>
      <img src={logoMark} alt="" width="84" height="39" className="logo-on-light h-7 w-auto min-[400px]:h-9" />
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] font-medium tracking-[0.14em] text-gold-metal min-[400px]:text-[1.6rem]">BAISUY</span>
        <span className="mt-0.5 block whitespace-nowrap text-[0.5rem] font-semibold tracking-[0.26em] text-stone min-[400px]:text-[0.56rem] min-[400px]:tracking-[0.3em]">PROPERTIES DEVELOPERS</span>
      </span>
    </Link>
  )
}

const desktopLink = ({ isActive }) =>
  `relative py-2 text-[0.74rem] font-medium uppercase tracking-[0.14em] xl:text-[0.8rem] xl:tracking-[0.16em] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
    isActive ? 'text-ink after:scale-x-100' : 'text-ink/60 hover:text-ink after:scale-x-0 hover:after:scale-x-100'
  }`

function Dropdown({ item }) {
  const { pathname } = useLocation()
  const active = item.children.some((c) => c.to === pathname)
  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        className={`flex items-center gap-1.5 py-2 text-[0.74rem] font-medium uppercase tracking-[0.14em] transition-colors xl:text-[0.8rem] xl:tracking-[0.16em] ${active ? 'text-ink' : 'text-ink/60 hover:text-ink'}`}
      >
        {item.label}
        <ChevronDown className="size-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
      </button>
      <div className="invisible absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 ease-luxe group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="shadow-soft rounded-2xl border border-line bg-white p-2">
          {item.children.map((c) => (
            <li key={c.to}>
              <NavLink
                to={c.to}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 font-display text-lg transition-colors ${isActive ? 'bg-sand text-gold-text' : 'text-ink/80 hover:bg-sand hover:text-ink'}`
                }
              >
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  // The menu counts as open only on the page it was opened from, so it closes on any route change.
  const [openPath, setOpenPath] = useState(null)
  const open = openPath === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpenPath(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        solid ? 'border-b border-line bg-ivory/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className={`container-x flex items-center justify-between transition-all duration-500 h-18 ${scrolled ? 'lg:h-18' : 'lg:h-22'}`}>
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-10">
          {navLinks.map((l) =>
            l.children ? (
              <Dropdown key={l.label} item={l} />
            ) : (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={desktopLink}>
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Button to="/contact" className="!px-4 !py-2.5 xl:!px-5">Get a quote</Button>
        </div>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 bg-white/60 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="blueprint absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-ivory lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-x py-4 sm:py-6">
              {navLinks.flatMap((l) => (l.children ? [{ heading: l.label }, ...l.children] : [l])).map((l, i) =>
                l.heading ? (
                  <li key={l.heading} className="eyebrow pb-1 pt-5 text-gold-text sm:pt-6">{l.heading}</li>
                ) : (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                    className="border-b border-line"
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) => `block py-3 font-display text-[1.65rem] sm:py-3.5 sm:text-3xl ${isActive ? 'text-gold-text' : 'text-ink'}`}
                    >
                      {l.label}
                    </NavLink>
                  </motion.li>
                ),
              )}
            </ul>
            <div className="container-x flex flex-col gap-3 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:flex-row">
              <Button to="/contact">Request a quote</Button>
              {company.phoneHref && (
                <Button href={company.phoneHref} variant="outline" arrow={false}>
                  <span className="flex items-center gap-2"><Phone className="size-4" /> {company.phone}</span>
                </Button>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
