# Baisuy Properties Developers — website

Static marketing site. React 19 + Vite + React Router + Tailwind CSS 4 + Motion. **No backend**: the quote form posts to Web3Forms (or opens the visitor's email app if no key is set).

```
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
npm run build      # → dist/
```

## Structure
```
src/
  data/            ← all site content (edit text here)
    company.js       phone, WhatsApp, email, address, hours, map embed
    services.js      the 5 services: Home cards + each service page's content
    about.js         intro, profile, vision, mission, values, pillars
    projects.js      featured projects + ongoing developments
    team.js          team members
    navigation.js    menu (Services is a dropdown)
    seo.js           page titles + meta descriptions
  components/
    layout/          Header, Footer, Layout, WhatsAppButton, ScrollToTop
    sections/        PageHero, CTABanner, ServiceCard, ProjectCard, TeamCard, FeatureGrid, Steps, Marquee
    ui/              Button, Reveal (scroll animation), SectionHeading, Skyline (gold line-art), PlaceholderTag
    forms/           QuoteForm
    Seo.jsx
  pages/           Home, About, ServicePage (one template for all services), PropertyDevelopment, Contact, NotFound
  lib/contact.js   form submission (Web3Forms / mailto fallback)
  styles/index.css design tokens (colours, fonts, animations) + utilities
```
Brand colours and fonts live in the `@theme` block of `src/styles/index.css`.

## Env vars
| Name | Purpose |
|---|---|
| `VITE_WEB3FORMS_KEY` | Access key from web3forms.com (free) for the company inbox. Without it the form falls back to `mailto:` |
| `VITE_SITE_URL` | `https://www.domain.com`, used for social share image URLs |

## Deploy
Vercel/Netlify: framework Vite, build `npm run build`, output `dist`. `vercel.json`, `public/_redirects` and `public/.htaccess` make deep links work on Vercel, Netlify and cPanel respectively.

`_legacy/` holds the previous frontend + Django backend for reference; delete it when no longer needed.
