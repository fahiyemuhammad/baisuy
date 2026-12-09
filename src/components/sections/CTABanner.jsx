import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Skyline from '../ui/Skyline.jsx'

export default function CTABanner({
  eyebrow = 'Start a project',
  title = 'Planning a project? Let’s build it right.',
  text = 'Tell us what you need and we will get back to you with a quote.',
  to = '/contact',
  label = 'Request a quote',
}) {
  return (
    <section className="bg-ivory py-14 sm:py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="grain border-gold-hair relative overflow-hidden rounded-[1.5rem] px-6 py-12 text-center sm:rounded-[2rem] sm:px-14 sm:py-16 lg:py-24 [--card-bg:#f6eedb]">
          <div aria-hidden="true" className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div aria-hidden="true" className="absolute left-1/2 top-full size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/30 blur-[100px]" />
          <Skyline id="cta-sky" animate={false} className="pointer-events-none absolute -bottom-8 -left-6 hidden w-96 opacity-40 md:block" />
          <Skyline id="cta-sky2" animate={false} className="pointer-events-none absolute -bottom-8 -right-6 hidden w-96 -scale-x-100 opacity-40 md:block" />
          <div className="relative mx-auto max-w-3xl">
            <p className="eyebrow justify-center text-gold-text">{eyebrow}</p>
            <h2 className="mt-5 text-[2.1rem] text-ink sm:mt-6 sm:text-5xl lg:text-6xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-stone sm:mt-6 sm:text-lg">{text}</p>
            <div className="mt-8 flex justify-center sm:mt-10">
              <Button to={to} variant="dark" className="w-full sm:w-auto">{label}</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
