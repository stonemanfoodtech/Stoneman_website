import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FAQS } from '../data/content'
import { SectionHeading, Reveal } from './ui'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="container-x max-w-4xl">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className={`rounded-2xl transition duration-300 ${isOpen ? 'glass-strong' : 'glass hover:bg-white/60'}`}>
                  <h3>
                    <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left font-display font-bold text-forest-800 sm:p-6 sm:text-lg">
                      {f.q}
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? 'rotate-45 bg-forest text-white' : 'bg-white/80 text-forest'}`}><Plus size={18} /></span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <p className="px-5 pb-6 leading-relaxed text-ink-600 sm:px-6">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
