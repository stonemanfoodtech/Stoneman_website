import { CheckCircle2 } from 'lucide-react'
import { Reveal } from './ui'

const BASE = import.meta.env.BASE_URL
const points = [
  'Registered food & beverage company based in Bhubaneswar, Odisha',
  'White labeling & contract manufacturing with an in-house R&D and pilot lab',
  'Food processing machinery, equipment and project consultation',
  'Partners with Odisha fruit growers to add value to local produce',
  'Serves brands, distributors, HoReCa and institutions across Eastern India',
]

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-lg">
            <div className="glass relative mx-auto aspect-square w-72 rounded-full p-5 sm:w-80">
              <img src={`${BASE}logo-round.png`} alt="Stoneman Food and Beverages Pvt. Ltd. logo" width="512" height="512" loading="lazy"
                className="h-full w-full rounded-full object-contain transition duration-700 hover:rotate-[8deg] hover:scale-105" />
              <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-leaf/40 to-lime/40 blur-3xl" />
            </div>
            <div className="glass-strong absolute -left-2 top-4 z-10 rounded-2xl p-4 animate-float sm:left-0">
              <p className="font-display text-3xl font-extrabold text-forest">2024</p>
              <p className="text-xs font-medium text-ink-500">Incorporated in Khordha</p>
            </div>
            <div className="glass-strong absolute -right-2 top-0 z-10 rounded-2xl p-4 animate-float [animation-delay:-3s] sm:right-4">
              <p className="font-display text-3xl font-extrabold text-teal">5-in-1</p>
              <p className="text-xs font-medium text-ink-500">Food & beverage services</p>
            </div>
            <div className="glass mt-8 rounded-3xl p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-teal">Our mission</p>
              <p className="mt-2 font-display text-lg font-bold leading-snug text-forest-800 sm:text-xl">Build a tech-driven food & beverage company from Odisha that helps every entrepreneur create, manufacture and scale great products.</p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-leaf" /> About Stoneman</span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">A modern food & beverage manufacturer, rooted in Odisha</h2>
            <p className="mt-6 text-base leading-relaxed text-ink-600 sm:text-lg">
              Stoneman Food & Beverages Pvt. Ltd. is a Bhubaneswar-based food & beverage company. We help brands and entrepreneurs with white labeling, contract manufacturing, R&D support, food processing machinery and consultation – so you can go from idea to retail shelf, or set up your own unit, with a single reliable partner in Odisha.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {points.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <li className="glass flex items-start gap-3 rounded-xl px-4 py-3 text-ink transition hover:translate-x-1 hover:bg-white/70"><CheckCircle2 className="mt-0.5 shrink-0 text-leaf" size={20} /> {p}</li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
