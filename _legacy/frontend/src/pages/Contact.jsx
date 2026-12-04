import Seo from '../components/Seo.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Section from '../components/Section.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import { company } from '../data/company.js'

function Method({ label, value, href, external }) {
  return (
    <div className="border-t-2 border-gold pt-3">
      <dt className="text-sm text-stone">{label}</dt>
      <dd className="mt-1 text-lg text-ink">
        {href ? (
          <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="underline underline-offset-4 hover:text-gold-deep">
            {value}
          </a>
        ) : (
          <span>{value}</span>
        )}
      </dd>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <Seo path="/contact" />
      <PageHeader title="Contact us" intro="Send a quote enquiry or reach us directly." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-3xl text-ink">Get in touch</h2>
            <dl className="mt-6 space-y-5">
              <Method label="Phone" value={company.phone} href={company.phoneHref} />
              <Method
                label="WhatsApp"
                value={company.whatsappHref ? 'Message us on WhatsApp' : 'WhatsApp number to be supplied'}
                href={company.whatsappHref}
                external
              />
              <Method label="Email" value={company.email} href={company.emailHref} />
              <Method label="Address" value={company.address} />
            </dl>
          </div>
          <div className="lg:col-span-3">
            <h2 className="mb-4 text-3xl text-ink">Request a quote</h2>
            <QuoteForm />
          </div>
        </div>
      </Section>
      <Section tone="white">
        <h2 className="text-3xl text-ink sm:text-4xl">Find us</h2>
        {company.mapEmbedUrl ? (
          <iframe
            title={`Map showing the location of ${company.name}`}
            src={company.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-96 w-full border-0"
          />
        ) : (
          <div className="mt-6 flex h-72 items-center justify-center bg-charcoal px-4 text-center text-white/75">
            Map to be added once the company address is supplied.
          </div>
        )}
      </Section>
    </>
  )
}
