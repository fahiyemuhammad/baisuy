# Baisuy Properties Developers website

Eight-page marketing site (React + Vite) with one Django endpoint that emails the quote form.
No database, admin, logins, analytics, blog, tender listings or payments. Text and images are edited by hand in `frontend/src/data/`.

```
frontend/   React 19, Vite, React Router, Tailwind CSS 4
backend/    Django, django-cors-headers, Gunicorn (contact form only, no models)
render.yaml Render blueprint for the backend
CONTENT_NEEDED.md   content still required from the company
```

## Run locally

**Backend** (Python 3.12)
```
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # leave EMAIL_HOST empty to print emails in the terminal
python manage.py runserver 8000
python manage.py test         # 9 tests
```

**Frontend** (Node 20+)
```
cd frontend
cp .env.example .env          # VITE_API_URL=http://localhost:8000
npm install
npm run dev                   # http://localhost:5173
```
`.env` for the backend must list `CORS_ALLOWED_ORIGINS=http://localhost:5173`.

## Editing content
| What | File |
|---|---|
| Phone, WhatsApp, email, address, map embed URL | `frontend/src/data/company.js` |
| Navigation | `data/navigation.js` |
| Service cards on Home | `data/services.js` |
| Service page wording | `data/servicePages.js` |
| Projects and ongoing developments | `data/projects.js` |
| Team | `data/team.js` |
| About text (profile, vision, mission, values) | `data/about.js` |
| Page titles and meta descriptions | `data/pages.js` |

Anything still unfinished shows a "Placeholder" tag or "to be supplied". Add photos to `src/assets/images/`, import them in the data file, and compress to WebP under about 200 KB first (for example in Squoosh).

## Environment variables

**Frontend (Vercel)**
| Name | Purpose |
|---|---|
| `VITE_API_URL` | Backend base URL, for example `https://api.yourdomain.com` (no trailing slash) |
| `VITE_SITE_URL` | Public site URL, for example `https://www.yourdomain.com`. Used for the social share image link. Without it the image link is relative and some platforms will not show it |
| `VITE_CONTACT_ENDPOINT` | Optional. Overrides the whole form URL (see Formspree below) |

**Backend (Render)**
| Name | Purpose |
|---|---|
| `DJANGO_SECRET_KEY` | Required when `DEBUG` is off. Render generates one from `render.yaml` |
| `DEBUG` | `False` in production |
| `ALLOWED_HOSTS` | Comma-separated, for example `api.yourdomain.com,baisuy-api.onrender.com` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated site origins with `https://`, no trailing slash: root and `www` |
| `CONTACT_RECIPIENT_EMAIL` | Where enquiries are delivered |
| `DEFAULT_FROM_EMAIL` | From address, for example `Baisuy Properties Developers <no-reply@yourdomain.com>` |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS` | SMTP account (see below) |
| `CONTACT_RATE_LIMIT` | Submissions per hour per IP, default 5 |
| `TRUSTED_PROXY_COUNT` | Proxies in front of Django, default 1 (Render). Check the logged IP is the visitor's, not Render's |

## Contact form

`POST /api/contact/` takes JSON: `name`, `email`, `phone`, `service`, `message`, and a hidden honeypot field `website`.
- Success: `200 {"success": true, "message": "..."}`
- Validation error: `400 {"success": false, "message": "...", "errors": {"field": ["..."]}}`
- Rate limit: `429`. Email failure: `502`. Unreadable request: `400`.
- A filled honeypot returns success and sends nothing. Only valid submissions count towards the rate limit.
- Success sends the enquiry to `CONTACT_RECIPIENT_EMAIL` (reply-to is the visitor) and a confirmation to the visitor.
- The rate-limit counter is stored in a file cache, shared by workers on one instance. It resets if the instance is rebuilt.

**SMTP.** Use a real mail account on the company domain (company email host, Brevo, Mailgun, Gmail Workspace app password, etc.). Set SPF and DKIM for the sending domain at the DNS provider or confirmation emails are likely to land in spam.

**Switching to Formspree or Web3Forms.** Set `VITE_CONTACT_ENDPOINT` to the provider's URL. Their field names and requirements differ (Web3Forms needs an access key, Formspree uses `_gotcha` for its honeypot), so adjust the payload in `frontend/src/components/QuoteForm.jsx`. This has not been tested against either provider.

## Deployment

**Backend on Render.** New Blueprint from this repo (`render.yaml`), or create a Web Service with root directory `backend`, build `pip install -r requirements.txt`, start `gunicorn config.wsgi:application`. Set the environment variables above. On the free plan the service sleeps when idle and the first enquiry after a pause can take a minute; the form waits up to 45 seconds. Use a paid instance if that is not acceptable.

**Frontend on Vercel.** Import the repo, root directory `frontend`, framework Vite (build `npm run build`, output `dist`). Set `VITE_API_URL` and `VITE_SITE_URL`. `vercel.json` rewrites every path to `index.html` so nested routes load directly.

**Other hosts.** Netlify uses `public/_redirects`. cPanel/Apache uses `public/.htaccess`: upload the contents of `dist/`. A cPanel Python app can run the backend instead of Render.

## DNS

Use the exact values each host shows in its dashboard; these are the usual ones and have not been checked for this domain.

| Host | Type | Value |
|---|---|---|
| `@` (root) | A | `76.76.21.21` (Vercel) |
| `www` | CNAME | `cname.vercel-dns.com` (Vercel) |
| `api` | CNAME | `<your-service>.onrender.com` (Render) |

Add `yourdomain.com`, `www.yourdomain.com` in Vercel, and `api.yourdomain.com` in Render under Custom Domains. Both hosts issue SSL certificates automatically once DNS resolves. Set the root domain to redirect to `www` (or the reverse) in Vercel.

## Production readiness checklist

Nothing below has been verified. It needs a deployed site and the company's accounts.

- [ ] Replace every placeholder (see `CONTENT_NEEDED.md`), and have the company approve the draft service wording
- [ ] Set all environment variables; `DEBUG=False`; `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` match the live domains
- [ ] DNS records added; root, `www` and `api` all load over HTTPS with a valid certificate
- [ ] Send a real enquiry from a phone: company email arrives, confirmation arrives, neither is in spam
- [ ] Submit more than 5 enquiries to confirm the rate limit, and check the IP in the logs is the visitor's
- [ ] Load each route directly by URL (for example `/tenders`) and confirm no 404
- [ ] Click every phone, WhatsApp and email link and check the map
- [ ] Run Lighthouse on mobile and fix any heavy images
- [ ] Check the social share image with a link preview tool after setting `VITE_SITE_URL`
- [ ] After HTTPS is confirmed on all domains, raise `SECURE_HSTS_SECONDS` in `backend/config/settings.py`
- [ ] Save hosting, DNS and email logins in the password manager
