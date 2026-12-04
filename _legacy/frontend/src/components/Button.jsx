import { Link } from 'react-router-dom'

const variants = {
  gold: 'bg-gold text-ink hover:bg-gold-light',
  outline: 'border border-gold text-gold-light hover:bg-gold hover:text-ink',
  dark: 'bg-ink text-gold-light hover:bg-charcoal',
}

export default function Button({ to, variant = 'gold', children }) {
  return (
    <Link to={to} className={`inline-block px-6 py-3 text-sm font-medium transition-colors ${variants[variant]}`}>
      {children}
    </Link>
  )
}
