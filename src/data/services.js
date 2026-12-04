import { Building2, HardHat, Compass, FileSignature, Landmark } from 'lucide-react'

// DRAFT wording based only on the service names in the brief. The company should approve or replace it.
// Each entry drives a Home card and its own page (pages/ServicePage.jsx).
//   layout: 'grid'  → items shown as feature cards
//   layout: 'steps' → items shown as a numbered timeline
export const services = [
  {
    slug: 'property-development',
    to: '/property-development',
    icon: Building2,
    title: 'Property Development',
    summary: 'From land and feasibility to a finished, ready-to-occupy development.',
    headline: 'Developing property with long-term value',
    intro: 'Baisuy takes developments from the first idea to completion, carrying the planning, design, approvals and delivery in one place.',
    heading: 'Our development service',
    layout: 'grid',
    items: [
      { title: 'Planning & feasibility', text: 'Setting out the scope, budget and approach before any work begins.' },
      { title: 'Design & approvals', text: 'Preparing the drawings and securing the approvals a development needs.' },
      { title: 'Delivery', text: 'Carrying the development through construction to completion and handover.' },
    ],
  },
  {
    slug: 'construction',
    to: '/construction',
    icon: HardHat,
    title: 'Construction',
    summary: 'Building works, civil works and infrastructure, delivered with care on site.',
    headline: 'Construction, civil works & infrastructure',
    intro: 'From buildings to the roads and services around them, we build to the agreed design, budget and programme.',
    heading: 'What we build',
    layout: 'grid',
    items: [
      { title: 'Building construction', text: 'Residential and commercial building works, from foundations to finishes.' },
      { title: 'Civil works', text: 'Earthworks, drainage, paving and the groundwork a site depends on.' },
      { title: 'Infrastructure', text: 'Access roads, utilities and the services that connect a project.' },
    ],
  },
  {
    slug: 'project-management',
    to: '/project-management',
    icon: Compass,
    title: 'Project Management',
    summary: 'A clear, step-by-step path from your first brief to the day of handover.',
    headline: 'A clear path from brief to handover',
    intro: 'We plan, coordinate and monitor every stage, so you always know where the project stands.',
    heading: 'How a project runs',
    layout: 'steps',
    items: [
      { title: 'Brief & scope', text: 'We agree what the project must deliver, where, and by when.' },
      { title: 'Planning & budget', text: 'We set the programme and budget and confirm who does what.' },
      { title: 'Design & approvals', text: 'Designs are finalised and the required approvals are obtained.' },
      { title: 'Procurement', text: 'Materials, contractors and suppliers are selected and appointed.' },
      { title: 'Construction & monitoring', text: 'Work proceeds on site while progress, cost and quality are tracked.' },
      { title: 'Handover', text: 'The project is inspected, defects are resolved and it is handed over.' },
    ],
  },
  {
    slug: 'contract-management',
    to: '/contract-management',
    icon: FileSignature,
    title: 'Contract Management',
    summary: 'Contracts, costs and variations kept in order for the life of the project.',
    headline: 'Contracts kept in order, start to finish',
    intro: 'We administer the contract, track costs and changes, and keep you informed until the final account is closed.',
    heading: 'What contract management covers',
    layout: 'grid',
    items: [
      { title: 'Contract administration', text: 'Keeping contract documents, notices and instructions in order.' },
      { title: 'Cost & variation tracking', text: 'Monitoring cost against budget and recording agreed changes.' },
      { title: 'Programme monitoring', text: 'Checking progress against the timeline and flagging delays early.' },
      { title: 'Reporting', text: 'Regular updates to the client on progress, cost and risk.' },
      { title: 'Close-out', text: 'Completing the final account and the handover documents.' },
    ],
  },
  {
    slug: 'tenders',
    to: '/tenders',
    icon: Landmark,
    title: 'Tenders',
    summary: 'How to engage Baisuy when you have a tender opportunity.',
    headline: 'Working with us on tenders',
    intro: 'Have a tender we could deliver on? Here is how to bring it to us. We do not list tenders on this site.',
    heading: 'How to engage us',
    layout: 'steps',
    items: [
      { title: 'Send us the details', text: 'Tell us the tender name, the issuing organisation and the closing date.' },
      { title: 'We review the requirements', text: 'We read the tender documents and check the scope against what we deliver.' },
      { title: 'We confirm how we can take part', text: 'We reply to confirm whether and how we can respond.' },
      { title: 'We prepare the response', text: 'If we proceed, we agree responsibilities and work to the closing date.' },
    ],
    cta: { title: 'Have a tender to discuss?', text: 'Send us the tender details and the closing date.', label: 'Send tender details' },
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
