// Contact form endpoint. To switch to Formspree or Web3Forms, set VITE_CONTACT_ENDPOINT to the
// provider's URL. Their field names and requirements differ, so check QuoteForm's payload first.
const apiUrl = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '')).replace(/\/$/, '')

export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || `${apiUrl}/api/contact/`
