import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 30, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`}>
      <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-leaf" /> {eyebrow}</span>
      <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">{text}</p>}
    </Reveal>
  )
}

/**
 * FlipButton – interactive CTA
 *  • colour fill bursts from the pointer position (colour flip)
 *  • label rolls up and is replaced by a second label in the flipped colour
 *  • subtle magnetic pull toward the cursor (desktop only)
 *  • ripple on click / tap
 */
const VARIANTS = {
  primary: { base: 'bg-forest text-white shadow-lift', fill: 'bg-gradient-to-br from-lime-300 via-lime to-leaf', a: 'text-white', b: 'text-forest-900' },
  light: { base: 'bg-white/60 text-forest border border-white/80 shadow-glass backdrop-blur-xl', fill: 'bg-gradient-to-br from-forest to-teal', a: 'text-forest', b: 'text-white' },
  lime: { base: 'bg-lime text-forest-900 shadow-lift', fill: 'bg-forest-900', a: 'text-forest-900', b: 'text-lime-300' },
}

export function FlipButton({ href, children, icon: Icon, variant = 'primary', className = '', full = false, ...rest }) {
  const ref = useRef(null)
  const [ripples, setRipples] = useState([])
  const v = VARIANTS[variant]

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    el.style.setProperty('--x', `${x}px`)
    el.style.setProperty('--y', `${y}px`)
    if (e.pointerType === 'mouse') el.style.transform = `translate(${(x - r.width / 2) * 0.12}px, ${(y - r.height / 2) * 0.25}px)`
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = '' }
  const onDown = (e) => {
    const r = ref.current.getBoundingClientRect()
    const id = Date.now()
    setRipples((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }])
    setTimeout(() => setRipples((p) => p.filter((q) => q.id !== id)), 700)
  }

  const Tag = href ? 'a' : 'button'
  const label = (cls) => (
    <span className={`flex items-center justify-center gap-2 whitespace-nowrap ${cls}`}>
      {children}{Icon && <Icon size={18} className="transition-transform duration-300 group-hover:translate-x-1" />}
    </span>
  )

  return (
    <Tag
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={onDown}
      className={`group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 font-semibold transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_18px_40px_-12px_rgba(11,90,67,0.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-leaf/40 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 ${v.base} ${full ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {/* colour flip fill */}
      <span aria-hidden="true" className={`absolute left-[var(--x,50%)] top-[var(--y,50%)] -z-10 aspect-square w-[260%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-100 ${v.fill}`} />
      {/* shine sweep */}
      <span aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shine" />
      {/* rolling label */}
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-[120%]">{label(v.a)}</span>
        <span aria-hidden="true" className="absolute inset-0 block translate-y-[120%] transition-transform duration-300 ease-out group-hover:translate-y-0">{label(v.b)}</span>
      </span>
      {ripples.map((r) => (
        <span key={r.id} aria-hidden="true" className="pointer-events-none absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 animate-ripple" style={{ left: r.x, top: r.y }} />
      ))}
    </Tag>
  )
}
