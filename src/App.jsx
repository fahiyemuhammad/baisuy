import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'

// Home loads eagerly; other pages are split into their own chunks.
const About = lazy(() => import('./pages/About.jsx'))
const ServicePage = lazy(() => import('./pages/ServicePage.jsx'))
const PropertyDevelopment = lazy(() => import('./pages/PropertyDevelopment.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="property-development" element={<PropertyDevelopment />} />
        <Route path="construction" element={<ServicePage key="construction" slug="construction" />} />
        <Route path="project-management" element={<ServicePage key="project-management" slug="project-management" />} />
        <Route path="contract-management" element={<ServicePage key="contract-management" slug="contract-management" />} />
        <Route path="tenders" element={<ServicePage key="tenders" slug="tenders" />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
