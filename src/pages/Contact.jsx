import { Clock, Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/sections/PageHero.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import QuoteForm from '../components/forms/QuoteForm.jsx'
import { company } from '../data/company.js'

const methods = [
  { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: company.whatsappHref ? 'Message us on WhatsApp' : 'WhatsApp number to be supplied', href: company.whatsappHref, external: true },
  { icon: Mail, label: 'Email', value: company.email, href: company.emailHref },
  { icon: MapPin, label: 'Visit', value: company.address },
  { icon: Clock, label: 'Hours', value: company.hours },
]

function Method({ icon: Icon, label, value, href, external, delay }) {
  const body = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl sm:size-12 border border-gold/40 bg-sand text-gold-text transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
        <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold-text">{label}</span>
        <span className="mt-1 block break-words text-base text-ink sm:text-lg">{value}</span>
      </span>
      {href && <ArrowUpRight className="size-5 text-ink/30 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-text" aria-hidden="true" />}
    </>
  )
  const cls = 'group flex h-full items-center gap-4 shadow-soft rounded-3xl border border-line bg-white p-4 sm:gap-5 sm:p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/50'
  return (
    <Reveal as="li" delay={delay}>
      {href ? (
        <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </Reveal>
  )
}

export default function Contact() {
  return (
    <>
      <Seo path="/contact" />
      <PageHero crumb="Contact" eyebrow="Get in touch" title={<>Let’s talk about <em className="text-gold-metal">your project.</em></>} intro="Send a quote enquiry below, or reach us directly by phone, WhatsApp or email." />

      <section className="bg-ivory py-14 sm:py-20 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-text">Reach us directly</p>
            <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1 sm:[&>li:last-child:nth-child(odd)]:col-span-2 lg:[&>li:last-child:nth-child(odd)]:col-span-1">
              {methods.map((m, i) => <Method key={m.label} {...m} delay={i * 0.06} />)}
            </ul>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="grain border-gold-hair shadow-soft relative overflow-hidden rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-10 lg:p-12 xl:p-14 [--card-bg:#fff]">
              <div aria-hidden="true" className="absolute -right-32 -top-32 size-80 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative">
                <p className="eyebrow text-gold-text">Request a quote</p>
                <h2 className="mt-4 text-[2rem] text-ink sm:text-5xl">Tell us what you’re planning.</h2>
                <p className="mt-4 text-stone">A few details help us give you an accurate quote.</p>
                <div className="mt-8 sm:mt-10"><QuoteForm /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-16 sm:pb-24 lg:pb-32">
        <div className="container-x">
          <Reveal className="overflow-hidden rounded-[1.5rem] border border-line sm:rounded-[2rem]">
            {company.mapEmbedUrl ? (
              <iframe
                title={`Map showing the location of ${company.name}`}
                src={company.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 grayscale-[0.4] sm:h-96 lg:h-[28rem]"
              />
            ) : (
              <div className="grain relative grid h-64 place-items-center sm:h-80 bg-gradient-to-b from-white to-sand px-6 text-center">
                <div aria-hidden="true" className="blueprint absolute inset-0" />
                <div className="relative">
                  <MapPin className="mx-auto size-10 text-gold-text" strokeWidth={1.3} aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl text-ink sm:text-3xl">Map coming soon</p>
                  <p className="mt-2 text-sm text-stone">It will appear here once the office address is confirmed.</p>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
