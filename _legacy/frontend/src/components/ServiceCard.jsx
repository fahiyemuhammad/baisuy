import { Link } from 'react-router-dom'

export default function ServiceCard({ title, summary, to }) {
  return (
    <Link
      to={to}
      className="group flex h-full flex-col border-t-2 border-gold bg-white p-6 transition-shadow hover:shadow-md"
    >
      <h3 className="text-2xl text-ink">{title}</h3>
      <p className="mt-3 flex-1 text-stone">{summary}</p>
      <span className="mt-5 text-sm font-medium text-gold-text underline-offset-4 group-hover:underline">
        Learn more about {title.toLowerCase()}
      </span>
    </Link>
  )
}
