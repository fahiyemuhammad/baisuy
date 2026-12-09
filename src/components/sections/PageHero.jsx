import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import Skyline from '../ui/Skyline.jsx'

const ease = [0.22, 1, 0.36, 1]

// Banner at the top of inner pages: breadcrumb, eyebrow, title, intro and skyline artwork.
export default function PageHero({ eyebrow, title, intro, crumb, children }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white pb-14 pt-28 sm:pb-20 sm:pt-36 lg:pb-28 lg:pt-44">
      <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_75%_40%,black,transparent_70%)]" />

      <div className="container-x relative grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {crumb && (
            <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.68rem] uppercase tracking-[0.2em] text-stone sm:text-xs">
                <li><Link to="/" className="hover:text-ink">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="size-3" /></li>
                <li aria-current="page" className="text-gold-text">{crumb}</li>
              </ol>
            </motion.nav>
          )}
          {eyebrow && (
            <motion.p className="eyebrow mt-8 text-gold-text sm:mt-10" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            className="mt-5 max-w-5xl text-[clamp(2.4rem,11vw,3rem)] text-ink sm:mt-6 sm:text-6xl lg:text-[4.4rem] xl:text-[4.8rem]"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
          >
            {title}
          </motion.h1>
          {intro && (
            <motion.p
              className="mt-6 max-w-3xl text-base leading-relaxed text-stone sm:mt-8 sm:text-lg lg:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease }}
            >
              {intro}
            </motion.p>
          )}
          {children}
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <div className="border-gold-hair shadow-soft ml-auto max-w-lg rounded-[2rem] bg-white p-6 [--card-bg:#ffffff]">
            <Skyline id="page-sky" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
