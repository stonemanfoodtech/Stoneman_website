import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { PROCESS } from '../data/content'
import { Reveal, SectionHeading } from './ui'

const facility = [
  { title: 'Processing Line', text: 'Stainless-steel pulping, blending and pasteurisation equipment with digital control panels.', grad: 'from-leaf/70 via-teal/60 to-forest/80' },
  { title: 'R&D & Pilot Lab', text: 'Recipe trials, sensory testing and small pilot batches before full-scale runs.', grad: 'from-lime/80 via-leaf/60 to-teal/70' },
  { title: 'Filling & Packing', text: 'Bottle filling, capping, batch coding, labelling and carton packing.', grad: 'from-teal/70 via-forest/60 to-forest/90' },
]

export default function Unit() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="unit" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Our manufacturing unit" title="Inside our Bhubaneswar beverage unit"
          text="Located at Baramunda, Bhubaneswar, our facility brings processing, R&D and packing together – built for consistent quality and fast turnaround." />

        <div className="grid gap-5 md:grid-cols-3">
          {facility.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="glass group relative h-full overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-2 hover:shadow-lift">
                {/* Replace with real unit photos: put images in /public/images and use <img> here */}
                <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${f.grad} sm:h-56`}>
                  <div className="absolute inset-0 grid-bg opacity-60 mix-blend-overlay" />
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-2xl transition duration-700 group-hover:scale-150" />
                  <div className="absolute bottom-5 left-5 h-16 w-10 rounded-b-md rounded-t-xl border border-white/70 bg-white/30 backdrop-blur transition duration-500 group-hover:-translate-y-2" />
                  <div className="absolute bottom-5 left-[4.5rem] h-24 w-14 rounded-b-md rounded-t-2xl border border-white/70 bg-white/30 backdrop-blur transition delay-75 duration-500 group-hover:-translate-y-3" />
                  <div className="absolute bottom-5 left-[8.5rem] h-12 w-20 rounded-lg border border-white/70 bg-white/30 backdrop-blur transition delay-150 duration-500 group-hover:-translate-y-2" />
                  <span className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-forest backdrop-blur">0{i + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-ink-600">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div ref={ref} className="relative mx-auto mt-24 max-w-4xl">
          <Reveal><h3 className="mb-12 text-center text-2xl font-extrabold sm:text-3xl">Our manufacturing process</h3></Reveal>
          <div className="absolute bottom-0 left-6 top-24 w-1 -translate-x-1/2 rounded-full bg-forest/10 md:left-1/2">
            <motion.div style={{ height }} className="w-1 rounded-full bg-gradient-to-b from-leaf via-teal to-lime" />
          </div>
          <ol className="space-y-10">
            {PROCESS.map((p, i) => (
              <li key={p.step} className={`relative flex pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
                <span className={`absolute left-0 top-1 grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-gradient-to-br from-leaf to-teal font-display text-sm font-bold text-white shadow-lg ${i % 2 ? 'md:-left-6' : 'md:-right-6 md:left-auto'}`}>{p.step}</span>
                <Reveal className="glass w-full rounded-2xl p-5 transition hover:bg-white/70">
                  <h4 className="text-lg font-bold">{p.title}</h4>
                  <p className="mt-1 text-ink-600">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
