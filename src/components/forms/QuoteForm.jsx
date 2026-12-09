import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, AlertCircle, LoaderCircle, Send } from 'lucide-react'
import { services } from '../../data/services.js'
import { canSubmitOnline, mailtoLink, sendEnquiry } from '../../lib/contact.js'

const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: 'other', label: 'Something else' }]
const empty = { name: '', email: '', phone: '', service: '', message: '', botcheck: '' }
const GENERIC_ERROR = 'We could not send your enquiry. Please try again, or contact us by phone or WhatsApp.'

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a phone number (at least 7 digits).'
  if (!f.service) e.service = 'Please choose a service.'
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  return e
}

const control = (bad) =>
  `peer w-full rounded-2xl border bg-ivory px-5 pb-3 pt-7 text-ink placeholder-transparent outline-none transition-colors duration-300 focus:border-gold focus:bg-white focus:ring-4 focus:ring-gold/15 ${
    bad ? 'border-red-500/70' : 'border-line hover:border-ink/25'
  }`
const floatLabel =
  'pointer-events-none absolute left-5 top-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-text transition-all duration-300 peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-normal peer-placeholder-shown:text-stone peer-focus:top-2.5 peer-focus:text-[0.68rem] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.18em] peer-focus:text-gold-text'

export default function QuoteForm({ defaultService = '' }) {
  const [form, setForm] = useState({ ...empty, service: defaultService })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [message, setMessage] = useState('')

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields.')
      return
    }
    const serviceLabel = serviceOptions.find((o) => o.value === form.service)?.label ?? form.service

    if (!canSubmitOnline) {
      const link = mailtoLink(form, serviceLabel)
      if (!link) {
        setStatus('error')
        setMessage('Online enquiries are not set up yet. Please contact us by phone or WhatsApp.')
        return
      }
      window.location.href = link
      setStatus('success')
      setMessage('Your email app should open with the enquiry ready to send.')
      return
    }

    setStatus('sending')
    setMessage('')
    try {
      await sendEnquiry(form, serviceLabel)
      setStatus('success')
      setForm({ ...empty })
      setMessage('Thank you. We have received your enquiry and will be in touch shortly.')
    } catch {
      setStatus('error')
      setMessage(GENERIC_ERROR)
    }
  }

  const err = (name) =>
    errors[name] && <p id={`qf-${name}-err`} className="mt-2 pl-1 text-sm text-red-700">{errors[name]}</p>
  const common = (name) => ({
    id: `qf-${name}`,
    name,
    value: form[name],
    onChange: update,
    placeholder: ' ',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `qf-${name}-err` : undefined,
    className: control(errors[name]),
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      <AnimatePresence mode="wait">
        {(status === 'success' || status === 'error') && message && (
          <motion.p
            key={status + message}
            role={status === 'error' ? 'alert' : 'status'}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm sm:col-span-2 ${
              status === 'success' ? 'border-emerald-600/30 bg-emerald-50 text-emerald-900' : 'border-red-600/30 bg-red-50 text-red-900'
            }`}
          >
            {status === 'success' ? <CheckCircle2 className="size-5 shrink-0" /> : <AlertCircle className="size-5 shrink-0" />}
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="relative">
        <input type="text" autoComplete="name" {...common('name')} />
        <label htmlFor="qf-name" className={floatLabel}>Full name</label>
        {err('name')}
      </div>
      <div className="relative">
        <input type="tel" autoComplete="tel" {...common('phone')} />
        <label htmlFor="qf-phone" className={floatLabel}>Phone</label>
        {err('phone')}
      </div>
      <div className="relative sm:col-span-2">
        <input type="email" autoComplete="email" {...common('email')} />
        <label htmlFor="qf-email" className={floatLabel}>Email address</label>
        {err('email')}
      </div>

      <fieldset className="sm:col-span-2" aria-describedby={errors.service ? 'qf-service-err' : undefined}>
        <legend className="mb-3 pl-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold-text">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((o) => (
            <label key={o.value} className="cursor-pointer">
              <input type="radio" name="service" value={o.value} checked={form.service === o.value} onChange={update} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line bg-ivory px-3.5 py-2 text-[0.82rem] sm:px-4 sm:text-sm text-ink/75 transition-all duration-300 hover:border-gold/60 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-gold-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                {o.label}
              </span>
            </label>
          ))}
        </div>
        {err('service')}
      </fieldset>

      <div className="relative sm:col-span-2">
        <textarea rows={5} {...common('message')} className={`${control(errors.message)} resize-none`} />
        <label htmlFor="qf-message" className={floatLabel}>Tell us about your project</label>
        {err('message')}
      </div>

      {/* Honeypot: hidden from people, often filled in by bots. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" checked={!!form.botcheck} onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked ? 'on' : '' }))} />

      <div className="flex flex-col-reverse items-stretch gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-stone">We reply to every enquiry. Your details are only used to respond to you.</p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex w-full shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full sm:w-auto bg-ink px-8 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.16em] text-gold-light shadow-[0_14px_30px_-14px_rgba(20,18,14,0.6)] hover:bg-charcoal transition-all duration-500 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending' : 'Send enquiry'}
          {status === 'sending' ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4 transition-transform group-hover:translate-x-0.5" />}
        </button>
      </div>
    </form>
  )
}
