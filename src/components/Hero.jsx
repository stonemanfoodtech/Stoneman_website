import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, FlaskConical, Factory, Tag, Leaf, Cog } from 'lucide-react'
import { FlipButton } from './ui'

const Scene3D = lazy(() => import('./Scene3D'))

function canRender3D() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

const badges = [
  { icon: Factory, label: 'Contract Manufacturing', sub: 'Bhubaneswar unit', cls: 'left-0 top-[16%]' },
  { icon: FlaskConical, label: 'R&D Support', sub: 'Recipe to pilot', cls: 'right-0 top-[6%]' },
  { icon: Tag, label: 'White Labeling', sub: 'Your brand, our unit', cls: 'right-2 bottom-[12%]' },
  { icon: Cog, label: 'Machinery & Consultation', sub: 'Any food & beverage', cls: 'left-[2%] bottom-[22%]' },
]

const stats = [['5-in-1', 'F&B services'], ['Odisha', 'Based unit'], ['India', 'Wide supply']]

export default function Hero() {
  const [show3D, setShow3D] = useState(false)
  const [active, setActive] = useState(true)
  const sectionRef = useRef(null)

  useEffect(() => { setShow3D(canRender3D()) }, [])

  // Pause the 3D render loop when the hero is scrolled away or the tab is hidden
  useEffect(() => {
    let onScreen = true
    const update = () => setActive(onScreen && document.visibilityState === 'visible')
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update() }, { threshold: 0.05 })
    if (sectionRef.current) io.observe(sectionRef.current)
    document.addEventListener('visibilitychange', update)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', update) }
  }, [])

  return (
    <section id="top" ref={sectionRef} className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-16 lg:pt-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div className="relative z-10 text-center lg:text-left">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="eyebrow !normal-case !tracking-normal !text-sm">
            <MapPin size={14} /> Made in Odisha · Serving all of India
          </motion.span>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.4rem]">
            India’s <span className="text-gradient">Food & Beverage</span> Manufacturing Unit in Odisha
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg lg:mx-0">
            Stoneman Food & Beverages Pvt. Ltd. offers white labeling, contract manufacturing, R&D support, machinery & equipment and consultation for any kind of food & beverage business – from our unit in Bhubaneswar, Odisha to clients across India.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <FlipButton href="#contact" icon={ArrowRight} className="w-full sm:w-auto">Get a Manufacturing Quote</FlipButton>
            <FlipButton href="#services" variant="light" className="w-full sm:w-auto">Explore Services</FlipButton>
          </motion.div>

          <motion.dl initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="glass mx-auto mt-12 grid max-w-md grid-cols-3 divide-x divide-forest/10 rounded-2xl py-5 lg:mx-0">
            {stats.map(([v, l]) => (
              <div key={l} className="px-3 text-center">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-extrabold text-forest sm:text-3xl">{v}</dd>
                <dd className="mt-1 text-xs font-medium text-ink-500 sm:text-sm">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-[580px]">
          {/* glass disc behind the 3D scene */}
          <div className="absolute inset-[10%] rounded-full border border-white/80 bg-gradient-to-br from-white/80 via-white/30 to-leaf/20 shadow-[0_40px_120px_-30px_rgba(11,90,67,0.45),inset_0_2px_0_rgba(255,255,255,0.9)]" />
          <div className="absolute inset-[4%] rounded-full border border-forest/10 animate-[spin_40s_linear_infinite]">
            <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-lime shadow-[0_0_20px_#A8C64A]" />
            <span className="absolute -bottom-1.5 left-1/3 h-3 w-3 rounded-full bg-teal" />
          </div>
          <div className="absolute inset-[18%] rounded-full border border-dashed border-forest/15 animate-[spin_70s_linear_infinite_reverse]" />

          <div className="absolute inset-0">
            {show3D ? <Suspense fallback={<FallbackVisual />}><Scene3D active={active} /></Suspense> : <FallbackVisual />}
          </div>

          {badges.map((b, i) => (
            <motion.div key={b.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.15 }}
              className={`glass-strong absolute hidden items-center gap-3 rounded-2xl px-3.5 py-2.5 sm:flex animate-float ${b.cls}`} style={{ animationDelay: `${-i * 1.6}s` }}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-leaf to-teal text-white shadow-md"><b.icon size={18} /></span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-forest-800">{b.label}</span>
                <span className="block text-xs text-ink-500">{b.sub}</span>
              </span>
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
            className="glass-strong absolute bottom-[4%] left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-forest sm:flex">
            <Leaf size={14} className="text-leaf" /> Real fruit · Hygienic process
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function FallbackVisual() {
  return (
    <div className="grid h-full place-items-center">
      <svg viewBox="0 0 120 200" className="h-2/3 animate-float drop-shadow-[0_20px_40px_rgba(11,90,67,0.35)]">
        <defs><linearGradient id="fb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE38F" /><stop offset="1" stopColor="#4CAF7D" /></linearGradient></defs>
        <rect x="48" y="4" width="24" height="16" rx="4" fill="#00968A" />
        <path d="M50 20h20v16l18 26v120a14 14 0 0 1-14 14H46a14 14 0 0 1-14-14V62l18-26z" fill="rgba(255,255,255,0.6)" stroke="#0B5A43" strokeOpacity=".3" />
        <path d="M36 90h48v90a10 10 0 0 1-10 10H46a10 10 0 0 1-10-10z" fill="url(#fb)" />
        <rect x="32" y="110" width="56" height="34" fill="#0B5A43" />
      </svg>
    </div>
  )
}
