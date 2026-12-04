// DRAFT wording for the service pages, based only on the service names in the brief.
// The company should approve or replace every line before launch.
export const servicePages = {
  '/property-development': {
    title: 'Property Development',
    intro: 'Baisuy provides property development services from planning through to completion.',
    heading: 'Our development service',
    items: [
      { title: 'Planning', text: 'Setting out the scope and approach for a development before work begins.' },
      { title: 'Design and approvals', text: 'Preparing the plans and approvals a development needs.' },
      { title: 'Delivery', text: 'Carrying the development through to completion.' },
    ],
  },
  '/construction': {
    title: 'Construction',
    intro: 'Construction, civil works and infrastructure services.',
    heading: 'What we build',
    items: [
      { title: 'Construction', text: 'Construction services for your project.' },
      { title: 'Civil works', text: 'Civil works services for your project.' },
      { title: 'Infrastructure', text: 'Infrastructure services for your project.' },
    ],
  },
  '/project-management': {
    title: 'Project Management',
    intro: 'A clear path from first brief to handover, so clients know what happens at each stage.',
    heading: 'How a project runs',
    sequence: true,
    items: [
      { title: 'Brief and scope', text: 'We agree what the project must deliver, where, and by when.' },
      { title: 'Planning and budget', text: 'We set the programme and budget and confirm who does what.' },
      { title: 'Design and approvals', text: 'Designs are finalised and the required approvals are obtained.' },
      { title: 'Procurement', text: 'Materials, contractors and suppliers are selected and appointed.' },
      { title: 'Construction and monitoring', text: 'Work is carried out on site while progress, cost and quality are tracked.' },
      { title: 'Handover', text: 'The completed project is inspected, defects are resolved and the project is handed over.' },
    ],
  },
  '/tenders': {
    title: 'Tenders',
    intro: 'This page explains how to engage Baisuy on a tender opportunity. It does not list tenders.',
    heading: 'How to engage us',
    sequence: true,
    items: [
      { title: 'Send us the details', text: 'Use the contact form to tell us the tender name, the issuing organisation and the closing date.' },
      { title: 'We review the requirements', text: 'We read the tender documents and check the scope against what we can deliver.' },
      { title: 'We confirm how we can take part', text: 'We reply to confirm whether and how we can respond to the tender.' },
      { title: 'We prepare the response', text: 'If we proceed, we agree responsibilities and work to the closing date.' },
    ],
    ctaTitle: 'Have a tender to discuss?',
    ctaText: 'Send us the tender details and the closing date.',
    ctaLabel: 'Send tender details',
  },
  '/contract-management': {
    title: 'Contract Management',
    intro: 'Baisuy provides contract management services for your project.',
    heading: 'What contract management covers',
    items: [
      { title: 'Contract administration', text: 'Keeping contract documents, notices and instructions in order.' },
      { title: 'Cost and variation tracking', text: 'Monitoring costs against budget and recording agreed changes.' },
      { title: 'Programme monitoring', text: 'Checking progress against the agreed timeline and flagging delays early.' },
      { title: 'Reporting', text: 'Regular updates to the client on progress, cost and risks.' },
      { title: 'Close-out', text: 'Completing the final account and handover documents.' },
    ],
  },
}
