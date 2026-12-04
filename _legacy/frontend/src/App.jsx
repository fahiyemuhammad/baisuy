import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import NotFound from './pages/NotFound.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import PropertyDevelopment from './pages/PropertyDevelopment.jsx'
import Construction from './pages/Construction.jsx'
import ProjectManagement from './pages/ProjectManagement.jsx'
import Tenders from './pages/Tenders.jsx'
import ContractManagement from './pages/ContractManagement.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/property-development" element={<PropertyDevelopment />} />
        <Route path="/construction" element={<Construction />} />
        <Route path="/project-management" element={<ProjectManagement />} />
        <Route path="/tenders" element={<Tenders />} />
        <Route path="/contract-management" element={<ContractManagement />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
