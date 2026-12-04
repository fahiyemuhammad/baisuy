// Main navigation. `children` render as a dropdown on desktop and a group in the mobile menu.
export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  {
    label: 'Services',
    children: [
      { to: '/property-development', label: 'Property Development' },
      { to: '/construction', label: 'Construction' },
      { to: '/project-management', label: 'Project Management' },
      { to: '/contract-management', label: 'Contract Management' },
    ],
  },
  { to: '/tenders', label: 'Tenders' },
  { to: '/contact', label: 'Contact' },
]

// Flat list for the footer and anywhere that needs every page.
export const allPages = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/property-development', label: 'Property Development' },
  { to: '/construction', label: 'Construction' },
  { to: '/project-management', label: 'Project Management' },
  { to: '/contract-management', label: 'Contract Management' },
  { to: '/tenders', label: 'Tenders' },
  { to: '/contact', label: 'Contact' },
]
