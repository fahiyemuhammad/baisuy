import { company } from '../data/company.js'

// No backend: enquiries go to Web3Forms (free, emails the company inbox) when
// VITE_WEB3FORMS_KEY is set. Without a key we open the visitor's email app instead.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
export const canSubmitOnline = Boolean(WEB3FORMS_KEY)

export async function sendEnquiry(form, serviceLabel) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `New enquiry: ${serviceLabel} from ${form.name}`,
      from_name: `${company.shortName} website`,
      name: form.name,
      email: form.email,
      phone: form.phone,
      service: serviceLabel,
      message: form.message,
      botcheck: form.botcheck, // Web3Forms honeypot
    }),
    signal: AbortSignal.timeout(20000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'Send failed')
}
export async function sendenquiry(form, servicelabel){
 const res = await fetch('https://api.web3forms.com/submit', {

 })
}


// mailto: fallback with the enquiry pre-filled. Returns '' if no email address is configured.
export function mailtoLink(form, serviceLabel) {
  const to = company.emailHref.replace(/^mailto:/, '')
  if (!to) return ''
  const subject = `Quote enquiry: ${serviceLabel}`
  const body = `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
