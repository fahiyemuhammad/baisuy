import { useState } from 'react'
import { CONTACT_ENDPOINT } from '../config.js'
import { services } from '../data/services.js'

// Keep in sync with SERVICE_CHOICES in backend/contact/forms.py.
const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: 'other', label: 'Other' }]

const emptyForm = { name: '', email: '', phone: '', service: '', message: '', website: '' } // `website` is the honeypot
const GENERIC_ERROR = 'We could not send your enquiry. Please try again, or contact us by phone or WhatsApp.'

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter a valid email address.'
  if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone number with at least 7 digits.'
  if (!f.service) e.service = 'Choose a service.'
  if (f.message.trim().length < 10) e.message = 'Tell us a little more about your project (at least 10 characters).'
  return e
}

const inputClass = (bad) =>
  `mt-1 w-full border bg-white px-3 py-2.5 text-charcoal ${bad ? 'border-red-700' : 'border-stone/40'}`

export default function QuoteForm({ defaultService = '' }) {
  const [form, setForm] = useState({ ...emptyForm, service: defaultService })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [message, setMessage] = useState('')

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('error')
      setMessage('Please fix the highlighted fields.')
      return
    }
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(45000),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success !== false) {
        setStatus('success')
        setForm({ ...emptyForm })
        setErrors({})
        setMessage(data.message || 'Thank you. We have received your enquiry and will be in touch.')
        return
      }
      setErrors(data.errors || {})
      setStatus('error')
      setMessage(data.message || GENERIC_ERROR)
    } catch {
      setStatus('error')
      setMessage(GENERIC_ERROR)
    }
  }

  const field = (name, label, input) => (
    <div>
      <label htmlFor={`qf-${name}`} className="text-sm font-medium text-ink">{label}</label>
      {input}
      {errors[name] && (
        <p id={`qf-${name}-err`} className="mt-1 text-sm text-red-700">
          {Array.isArray(errors[name]) ? errors[name][0] : errors[name]}
        </p>
      )}
    </div>
  )
  const common = (name) => ({
    id: `qf-${name}`, name, value: form[name], onChange: update,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `qf-${name}-err` : undefined,
    className: inputClass(errors[name]),
  })

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 bg-white p-6 lg:p-8">
      {status === 'success' && (
        <p role="status" className="border border-green-700 bg-green-50 p-4 text-green-900">{message}</p>
      )}
      {status === 'error' && (
        <p role="alert" className="border border-red-700 bg-red-50 p-4 text-red-900">{message}</p>
      )}

      {field('name', 'Full name', <input type="text" autoComplete="name" required {...common('name')} />)}
      {field('email', 'Email', <input type="email" autoComplete="email" required {...common('email')} />)}
      {field('phone', 'Phone', <input type="tel" autoComplete="tel" required {...common('phone')} />)}
      {field('service', 'Service', (
        <select required {...common('service')}>
          <option value="">Choose a service</option>
          {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ))}
      {field('message', 'Your project', <textarea rows={5} required {...common('message')} />)}

      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="qf-website">Leave this field empty</label>
        <input id="qf-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-ink px-6 py-3 font-medium text-gold-light transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  )
}
