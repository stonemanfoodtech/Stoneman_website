import { motion } from 'framer-motion'
import { Anchor, Route, Sprout, Building, ArrowRight } from 'lucide-react'
import { FlipButton, Reveal, SectionHeading } from './ui'

const BASE = import.meta.env.BASE_URL

/* Regions arranged around the Odisha hub (positions in % of the visual box) */
const REGIONS = [
  { name: 'North India', sub: 'Delhi NCR · UP · Punjab', x: 50, y: 8 },
  { name: 'North-East', sub: 'Assam · Meghalaya', x: 84, y: 24 },
  { name: 'East India', sub: 'West Bengal · Jharkhand · Bihar', x: 84, y: 72 },
  { name: 'South India', sub: 'AP · Telangana · TN · Karnataka', x: 50, y: 92 },
  { name: 'West India', sub: 'Maharashtra · Gujarat', x: 16, y: 72 },
  { name: 'Central India', sub: 'Chhattisgarh · MP', x: 16, y: 24 },
]

const ADVANTAGES = [
  { icon: Route, title: 'Central eastern location', text: 'On the NH-16 and Howrah–Chennai rail corridor, linking East, South and North India.' },
  { icon: Anchor, title: 'Port connectivity', text: 'Close to Paradip and Gopalpur ports for bulk inbound material and outbound shipments.' },
  { icon: Sprout, title: 'Rich agri & fruit base', text: 'Odisha’s farms supply fresh fruits, spices and produce for natural, cost-effective products.' },
  { icon: Building, title: 'Industry-friendly state', text: 'Odisha’s growing food-processing ecosystem supports faster, scalable manufacturing.' },
]

export default function PanIndia() {
  return (
    <section id="india" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="India’s manufacturing unit in Odisha"
          title={<>Made in <span className="text-gradient">Odisha</span>, serving all of <span className="text-gradient">India</span></>}
          text="From our unit in Bhubaneswar we manufacture, white-label and supply food & beverage products, machinery and expertise to brands and businesses across the country."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          {/* Hub-and-spoke visual */}
          <Reveal>
            <div className="glass relative mx-auto aspect-square w-full max-w-[540px] rounded-[2.5rem] p-4">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="spoke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#4CAF7D" /><stop offset="1" stopColor="#00968A" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="30" fill="none" stroke="#0B5A43" strokeOpacity=".08" strokeWidth=".4" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#0B5A43" strokeOpacity=".06" strokeWidth=".4" strokeDasharray="1 1.5" />
                {REGIONS.map((r, i) => (
                  <motion.line key={r.name} x1="50" y1="50" x2={r.x} y2={r.y} stroke="url(#spoke)" strokeWidth=".55" strokeLinecap="round" strokeDasharray="2 1.6"
                    initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.12 }} />
                ))}
                {REGIONS.map((r, i) => (
                  <circle key={r.name + 'p'} r=".9" fill="#A8C64A">
                    <animateMotion dur={`${2.6 + i * 0.3}s`} repeatCount="indefinite" path={`M50 50 L${r.x} ${r.y}`} />
                  </circle>
                ))}
              </svg>

              {/* Odisha hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 -m-4 animate-ping rounded-full bg-leaf/25" />
                <div className="relative grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-gradient-to-br from-forest to-teal text-center text-white shadow-lift sm:h-32 sm:w-32">
                  <span>
                    <img src={`${BASE}logo-leaf.png`} alt="" className="mx-auto h-8 w-8 brightness-0 invert sm:h-9 sm:w-9" />
                    <span className="mt-1 block font-display text-sm font-extrabold">ODISHA</span>
                    <span className="hidden text-[10px] font-medium text-white/80 sm:block">Bhubaneswar unit</span>
                  </span>
                </div>
              </div>

              {/* Region chips – outer div positions, inner motion.div animates (keeps transforms separate) */}
              {REGIONS.map((r, i) => (
                <div key={r.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.1 }}
                    className="glass-strong group cursor-default rounded-xl px-2.5 py-1.5 text-center transition-colors hover:bg-forest sm:px-3 sm:py-2">
                    <span className="block whitespace-nowrap text-[11px] font-bold text-forest-800 group-hover:text-white sm:text-xs">{r.name}</span>
                    <span className="hidden whitespace-nowrap text-[10px] text-ink-500 group-hover:text-white/80 md:block">{r.sub}</span>
                  </motion.div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Copy + advantages */}
          <div>
            <Reveal>
              <h3 className="text-2xl font-extrabold leading-snug sm:text-3xl">India’s food & beverage manufacturing partner – with Odisha advantage</h3>
              <p className="mt-4 leading-relaxed text-ink-600">
                Whether you are a brand in Delhi, a distributor in Kolkata or an entrepreneur in Hyderabad, Stoneman can white-label, contract-manufacture and dispatch your products from Odisha – and help you set up your own unit anywhere in India.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ADVANTAGES.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.08}>
                  <div className="glass group h-full rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/75">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-leaf to-teal text-white shadow-md transition group-hover:rotate-[-8deg]"><a.icon size={20} /></span>
                    <h4 className="mt-4 font-bold">{a.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-8">
              <FlipButton href="#contact" icon={ArrowRight}>Partner from anywhere in India</FlipButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
