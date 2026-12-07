import { ArrowRight } from 'lucide-react'
import { INDUSTRIES } from '../data/content'
import { FlipButton, Reveal, SectionHeading } from './ui'

const BASE = import.meta.env.BASE_URL

export default function Industries() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Who we work with" title="Serving businesses across Odisha & all of India" />
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.label} delay={i * 0.05}>
              <div className="glass group flex cursor-default items-center gap-3 rounded-full px-5 py-3 transition duration-300 hover:-translate-y-1 hover:bg-forest">
                <ind.icon size={18} className="text-leaf transition group-hover:text-lime" />
                <span className="text-sm font-semibold text-forest-800 transition group-hover:text-white sm:text-base">{ind.label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest via-forest-600 to-teal p-8 text-white shadow-lift sm:p-12 lg:p-16">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-lime/40 blur-3xl animate-drift" />
            <div className="absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-aqua/30 blur-3xl animate-drift [animation-delay:-5s]" />
            <img src={`${BASE}logo-leaf.png`} alt="" aria-hidden="true" className="absolute -bottom-10 right-4 h-56 w-56 opacity-20 animate-float sm:h-72 sm:w-72" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold leading-tight !text-white sm:text-4xl">Launching a food or beverage brand – or setting up your own unit?</h2>
                <p className="mt-4 text-lg text-white/80">Tell us your idea – we’ll help with the recipe, machinery, white-label production and everything in between.</p>
              </div>
              <FlipButton href="#contact" variant="lime" icon={ArrowRight} className="shrink-0">Talk to our team</FlipButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
