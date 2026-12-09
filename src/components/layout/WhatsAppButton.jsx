import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { company } from '../../data/company.js'

const icon = (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.93 9.93 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.88-.12a17 17 0 0 1-1.7-.63c-3-1.3-4.95-4.33-5.1-4.53-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.45.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.52.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.32.38-.45.5-.15.15-.3.3-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.08 1.32 2.38 1.47.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.72-.17 1.42Z" />
  </svg>
)

const cls =
  'group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid size-13 place-items-center sm:bottom-6 sm:right-6 sm:size-15 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-[transform,opacity] duration-500 hover:scale-110'

// Until a WhatsApp number is set in data/company.js, the button leads to the Contact page.
export default function WhatsAppButton() {
  // On phones and tablets the button waits until the visitor scrolls, so it never covers the hero buttons.
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const update = () => setShown(window.scrollY > 240 || window.innerWidth >= 1024)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  const state = shown ? '' : ' pointer-events-none translate-y-6 opacity-0'
  const label = company.whatsappHref ? 'Chat with us on WhatsApp' : 'Contact us'
  const inner = (
    <>
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25 [animation-duration:2.5s]" />
      <span className="relative">{icon}</span>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap [@media(hover:hover)]:block rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ivory opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </>
  )
  return (
    <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}>
      {company.whatsappHref ? (
        <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className={cls + state} aria-label={label} tabIndex={shown ? undefined : -1}>{inner}</a>
      ) : (
        <Link to="/contact" className={cls + state} aria-label={label} tabIndex={shown ? undefined : -1}>{inner}</Link>
      )}
    </motion.div>
  )
}
