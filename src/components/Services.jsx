import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/content'
import { Reveal, SectionHeading } from './ui'

const ACCENTS = ['from-leaf to-teal', 'from-lime to-leaf', 'from-teal to-forest', 'from-lime-400 to-teal', 'from-leaf to-forest', 'from-teal to-lime']

/** Glass card with 3D tilt + spotlight that follows the pointer. */
function TiltCard({ children }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset}
      className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition-[transform,background-color,box-shadow] duration-200 ease-out hover:bg-white/70 hover:shadow-lift [transform-style:preserve-3d]">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.95), transparent 60%)' }} />
      {children}
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="What we provide" title={<>Complete food & beverage solutions in <span className="text-gradient">Odisha</span></>}
          text="White labeling, contract manufacturing, R&D, machinery and consultation for any kind of food & beverage – whether you are launching a brand or setting up your own unit." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.1}>
              <TiltCard>
                <div className="relative flex items-start justify-between [transform:translateZ(40px)]">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${ACCENTS[i]} text-white shadow-lg transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}><s.icon size={26} /></span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-forest/10 bg-white/60 text-forest transition duration-300 group-hover:rotate-45 group-hover:bg-forest group-hover:text-white"><ArrowUpRight size={18} /></span>
                </div>
                <h3 className="relative mt-6 text-xl font-bold [transform:translateZ(30px)]">{s.title}</h3>
                <p className="relative mt-3 leading-relaxed text-ink-600">{s.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
