import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Skyline from '../components/ui/Skyline.jsx'
import Marquee from '../components/sections/Marquee.jsx'
import ServiceCard from '../components/sections/ServiceCard.jsx'
import ProjectCard from '../components/sections/ProjectCard.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'
import { services, getService } from '../data/services.js'
import { projects } from '../data/projects.js'
import { about, pillars } from '../data/about.js'
import logoMark from '../assets/images/logo-mark-transparent.webp'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease },
})

function HeroButtons() {
  return (
    <>
      <Button to="/contact" className="w-full sm:w-auto">Request a quote</Button>
      <Button to="/about" variant="outline" arrow={false} className="w-full sm:w-auto">Discover Baisuy</Button>
    </>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-white text-ink">
      {/* atmosphere */}
      <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_65%_50%,black_10%,transparent_70%)]" />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-28 sm:gap-14 sm:pb-24 sm:pt-32 lg:grid-cols-12 lg:pb-16 lg:pt-28 [@media(max-height:30rem)]:pt-24">
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <motion.p {...rise(0.1)} className="eyebrow text-gold-text">Property development &amp; construction</motion.p>
          <motion.h1 {...rise(0.2)} className="mt-6 text-[clamp(2.6rem,12vw,3.2rem)] leading-[0.98] sm:mt-8 sm:text-7xl lg:text-[4.6rem] xl:text-[6.2rem]">
            Building spaces
            <br />
            that <em className="text-gold-metal pr-2 font-medium">endure.</em>
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-6 max-w-2xl text-base leading-relaxed text-stone sm:mt-8 sm:text-lg lg:text-xl">
            From the first plan to the final handover, Baisuy develops, builds and manages projects with care, clarity and craftsmanship.
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-11 hidden flex-wrap gap-4 lg:flex">
            <HeroButtons />
          </motion.div>
        </motion.div>

        <motion.div style={{ y: artY }} className="relative lg:col-span-5">
          <div className="relative">
            {/* arched frame holding the skyline artwork */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.2, ease }}
              className="border-gold-hair shadow-soft relative mx-auto aspect-[4/5] w-full max-w-[17rem] overflow-hidden sm:max-w-sm lg:max-w-lg rounded-t-full rounded-b-[2rem] bg-white [--card-bg:#ffffff]"
            >
              <div aria-hidden="true" className="blueprint absolute inset-0 opacity-40" />
              <Skyline id="hero-sky" className="absolute inset-x-1 bottom-8" />
              <div aria-hidden="true" className="absolute inset-0 rounded-t-full ring-1 ring-inset ring-gold/25 [margin:14px]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.3, ease }}
              className="shadow-soft absolute bottom-10 left-0 animate-float rounded-2xl border border-line bg-white/90 px-4 py-3 backdrop-blur-md sm:bottom-16 sm:left-[calc(50%-14rem)] sm:px-5 sm:py-4 lg:-left-6"
            >
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-gold-text">From</p>
              <p className="font-display text-xl text-ink sm:text-2xl">Plan <span className="text-gold">→</span> Handover</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 1.5, ease }}
              className="shadow-soft absolute right-0 top-12 animate-float rounded-2xl border border-line bg-white/90 px-4 py-3 backdrop-blur-md [animation-delay:1.5s] sm:right-[calc(50%-14rem)] sm:top-20 sm:px-5 sm:py-4 lg:-right-4"
            >
              <p className="font-display text-3xl text-gold-metal sm:text-4xl">0{services.length}</p>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-stone">Core services</p>
            </motion.div>
          </div>

          {/* on phones and tablets the buttons sit under the artwork */}
          <motion.div {...rise(0.6)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:hidden">
            <HeroButtons />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#intro"
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-stone transition-colors hover:text-gold-text lg:flex"
      >
        Scroll
        <span className="grid size-9 place-items-center rounded-full border border-ink/15">
          <ArrowDown className="size-3.5 animate-bounce" />
        </span>
      </motion.a>
    </section>
  )
}

function Intro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-ivory section-y-lg">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-gold-text">About Baisuy</p>
          <div className="relative mt-10 hidden aspect-square max-w-xs place-items-center rounded-full border border-line bg-white shadow-soft lg:grid">
            <div aria-hidden="true" className="absolute inset-3 rounded-full border border-gold/40" />
            <div aria-hidden="true" className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-gold/40 [margin:-14px]" />
            <img src={logoMark} alt="" width="450" height="210" loading="lazy" className="logo-on-light w-3/5" />
          </div>
        </Reveal>
        <div className="lg:col-span-8">
          <Reveal>
            <p className="font-display text-[1.7rem] font-light leading-[1.25] text-ink sm:text-4xl lg:text-[2.8rem] xl:text-[3.1rem]">
              {about.intro.split('. ').map((s, i, arr) => (
                <span key={i} className={i === 0 ? 'text-ink' : 'text-ink/40'}>
                  {s}{i < arr.length - 1 ? '. ' : ''}
                </span>
              ))}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-7 border-t border-ink/10 pt-10 sm:mt-14 sm:grid-cols-3 sm:gap-6 md:gap-10">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-3 sm:block">
                <p className="font-display text-4xl font-light leading-none text-gold/60 sm:text-5xl">0{i + 1}</p>
                <h3 className="text-2xl text-ink sm:mt-3">{p.title}</h3>
                <p className="col-start-2 mt-2 text-sm leading-relaxed text-stone">{p.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 sm:mt-12">
            <Button to="/about" variant="ghostDark">More about us</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="relative overflow-hidden bg-white section-y-lg">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={<>Everything your project needs, <em className="text-gold-metal">in one place.</em></>}
          />
          <Reveal>
            <p className="max-w-sm leading-relaxed text-stone">
              Five services that work together, so one team carries your project from idea to completion.
            </p>
          </Reveal>
        </div>

        {/* bento: first two cards span wider on large screens */}
        <div className="mt-10 sm:mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal
              key={s.slug}
              delay={(i % 3) * 0.1}
              className={`${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === services.length - 1 && services.length % 2 ? 'md:col-span-2' : ''}`}
            >
              <ServiceCard service={s} index={i} className={i < 2 ? 'sm:min-h-[22rem]' : 'sm:min-h-[20rem]'} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const steps = getService('project-management').items
  return (
    <section className="bg-ivory section-y-lg">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="How we work" title="A clear path, from brief to handover." />
          <Reveal>
            <Link to="/project-management" className="group inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
              See the full process
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
        <ol className="mt-10 sm:mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08} className="group relative grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-3 bg-white px-5 py-6 transition-colors duration-500 hover:bg-sand sm:block sm:p-8 lg:p-12">
              <span className="font-display text-4xl font-light leading-none text-gold/60 transition-colors duration-500 group-hover:text-gold-text sm:text-6xl">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-2xl text-ink sm:mt-6 sm:text-[1.7rem]">{s.title}</h3>
              <p className="col-start-2 mt-2 leading-relaxed text-stone">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="bg-white section-y-lg">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured projects"
          title="Work that speaks for itself."
          text="A selection of developments and builds. Photos and project details are on their way."
        />
        <div className="swipe-row mt-10 sm:mt-16">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12} className={i === 1 ? 'lg:mt-16' : ''}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <Marquee words={services.map((s) => s.title).concat('Civil Works', 'Infrastructure')} />
      <Intro />
      <Services />
      <Process />
      <Projects />
      <CTABanner />
    </>
  )
}
