import { ArrowRight, Phone } from 'lucide-react'
import { MACHINERY, CONSULTING, COMPANY } from '../data/content'
import { FlipButton, Reveal, SectionHeading } from './ui'

export default function Machinery() {
  return (
    <section id="machinery" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Machinery & consultation"
          title={<>Machinery, equipment & expert guidance for <span className="text-gradient">any food & beverage</span> business</>}
          text="Setting up a new unit or upgrading an existing one? We supply the right food processing machinery and guide you from project idea to commercial production."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Equipment grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {MACHINERY.map((m, i) => (
              <Reveal key={m.title} delay={(i % 2) * 0.08}>
                <div className="glass group flex h-full items-start gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/75 hover:shadow-lift">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/80 text-teal shadow-md transition duration-500 group-hover:rotate-[360deg] group-hover:bg-forest group-hover:text-lime">
                    <m.icon size={22} />
                  </span>
                  <span>
                    <h3 className="text-base font-bold sm:text-lg">{m.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">{m.text}</p>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Consultation panel */}
          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-forest-600 to-teal p-7 text-white shadow-lift sm:p-8">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/35 blur-3xl animate-drift" />
              <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-aqua/25 blur-3xl animate-drift [animation-delay:-6s]" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-lime backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Consultation
                </span>
                <h3 className="mt-5 text-2xl font-extrabold leading-snug !text-white sm:text-3xl">Start or grow your food & beverage unit with us</h3>
                <ol className="mt-7 space-y-3">
                  {CONSULTING.map((c, i) => (
                    <li key={c.title} className="group flex gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition duration-300 hover:bg-white/20">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime font-display text-sm font-extrabold text-forest-900 transition group-hover:scale-110">{i + 1}</span>
                      <span>
                        <span className="block font-semibold">{c.title}</span>
                        <span className="mt-0.5 block text-sm text-white/75">{c.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <FlipButton href="#contact" variant="lime" icon={ArrowRight} full>Book a Consultation</FlipButton>
                  <FlipButton href={COMPANY.phoneHref} variant="light" icon={Phone} full className="!bg-white/90">Call Now</FlipButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
