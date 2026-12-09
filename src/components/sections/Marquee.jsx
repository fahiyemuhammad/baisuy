// Slowly scrolling band of words. Content is duplicated so the loop is seamless.
export default function Marquee({ words }) {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center">
          <span className="px-6 font-display text-2xl sm:px-10 font-light uppercase tracking-[0.12em] text-ink/80 sm:text-4xl">{w}</span>
          <span className="text-gold" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="relative overflow-hidden border-y border-line bg-white py-5 sm:py-7 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
