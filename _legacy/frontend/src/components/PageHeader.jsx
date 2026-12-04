export default function PageHeader({ title, intro }) {
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <h1 className="max-w-3xl text-4xl text-gold-light sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-white/80">{intro}</p>}
      </div>
    </div>
  )
}
