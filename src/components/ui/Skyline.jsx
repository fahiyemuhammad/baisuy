import { motion, useReducedMotion } from 'motion/react'

// Gold line-art of three towers above a curve, echoing the Baisuy logo. Lines draw themselves in.
// `animate={false}` renders it static (used inside cards).
const towers = [
  { x: 110, top: 190, w: 92, floors: 7, delay: 0.3 },
  { x: 238, top: 70, w: 118, floors: 12, delay: 0 },
  { x: 392, top: 160, w: 92, floors: 8, delay: 0.5 },
]
const BASE = 330
const DEPTH = 22 // side face offset, gives the towers volume

function Tower({ x, top, w, floors, delay, draw }) {
  const h = BASE - top
  const step = h / floors
  const lines = []
  // front outline + side face
  lines.push(`M${x} ${BASE} V${top} H${x + w} V${BASE}`)
  lines.push(`M${x} ${top} L${x - DEPTH} ${top + DEPTH * 0.6} V${BASE}`)
  // floor slabs, each with a short return on the side face
  for (let i = 1; i < floors; i++) {
    const y = top + i * step
    lines.push(`M${x - DEPTH} ${y + DEPTH * 0.6} L${x} ${y} H${x + w}`)
  }
  return lines.map((d, i) => (
    <motion.path
      key={i}
      d={d}
      initial={draw}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2.2, delay: delay + i * 0.08, ease: [0.65, 0, 0.35, 1] }}
    />
  ))
}

export default function Skyline({ className = '', animate = true, id = 'sky' }) {
  const reduce = useReducedMotion()
  const draw = animate && !reduce ? { pathLength: 0, opacity: 0 } : false
  // the animated (hero) version is drawn heavier and darker so it reads clearly on white
  const stroke = animate ? 2.6 : 1.6
  return (
    <svg viewBox="40 40 500 340" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={animate ? '#c39a45' : '#d4ad5a'} />
          <stop offset="0.45" stopColor={animate ? '#8f6a22' : '#a8822f'} />
          <stop offset="1" stopColor={animate ? '#5e420f' : '#7a5718'} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="1" r="0.6">
          <stop offset="0" stopColor="#d4ad5a" stopOpacity={animate ? 0.1 : 0.28} />
          <stop offset="1" stopColor="#d4ad5a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="290" cy="340" rx="260" ry="120" fill={`url(#${id}-glow)`} />
      <g stroke={`url(#${id}-g)`} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        {towers.map((t, i) => <Tower key={i} {...t} draw={draw} />)}
        <motion.path
          d="M60 352 Q290 300 520 352"
          strokeWidth={stroke + 1.4}
          initial={draw}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, delay: 1.1, ease: [0.65, 0, 0.35, 1] }}
        />
      </g>
    </svg>
  )
}
