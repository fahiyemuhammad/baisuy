import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'
import ScrollToTop from './ScrollToTop.jsx'

export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
