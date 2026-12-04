import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo path="/404" />
      <meta name="robots" content="noindex" />
      <div className="bg-ink text-white">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center lg:py-32">
          <p className="font-display text-7xl text-gold">404</p>
          <h1 className="mt-4 text-4xl text-gold-light sm:text-5xl">This page does not exist</h1>
          <p className="mt-5 text-white/80">The link may be broken or the page may have moved.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" className="bg-gold px-6 py-3 font-medium text-ink hover:bg-gold-light">Go to the home page</Link>
            <Link to="/contact" className="border border-gold px-6 py-3 text-gold-light hover:bg-gold hover:text-ink">Contact us</Link>
          </div>
        </div>
      </div>
    </>
  )
}
