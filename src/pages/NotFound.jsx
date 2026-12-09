import { motion } from 'motion/react'
import Seo from '../components/Seo.jsx'
import Button from '../components/ui/Button.jsx'
import Skyline from '../components/ui/Skyline.jsx'

export default function NotFound() {
  return (
    <>
      <Seo path="/404" noindex />
      <section className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-white px-5 pb-20 pt-28 text-center text-ink">
        <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative">
          <div className="border-gold-hair shadow-soft mx-auto w-60 rounded-[1.5rem] sm:w-80 sm:rounded-[2rem] bg-white p-5 [--card-bg:#ffffff]">
            <Skyline id="nf-sky" className="w-full" />
          </div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-gold-metal mt-6 font-display text-[6.5rem] font-light leading-none sm:text-[11rem]">
            404
          </motion.p>
          <h1 className="mt-2 text-3xl sm:text-5xl">This page hasn’t been built yet.</h1>
          <p className="mx-auto mt-5 max-w-md text-stone">The link may be broken, or the page may have moved.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Button to="/">Back to home</Button>
            <Button to="/contact" variant="outline" arrow={false}>Contact us</Button>
          </div>
        </div>
      </section>
    </>
  )
}
