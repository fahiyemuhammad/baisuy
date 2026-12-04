import Button from './Button.jsx'

export default function CTABanner({
  title = 'Planning a project?',
  text = 'Tell us what you need and we will get back to you with a quote.',
  to = '/contact',
  label = 'Request a quote',
}) {
  return (
    <section className="bg-gold">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-3xl text-ink sm:text-4xl">{title}</h2>
          <p className="mt-2 text-ink/80">{text}</p>
        </div>
        <Button to={to} variant="dark">{label}</Button>
      </div>
    </section>
  )
}
