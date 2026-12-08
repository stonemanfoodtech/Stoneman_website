import { WHY } from '../data/content'
import { Reveal, SectionHeading } from './ui'

export default function Quality() {
  return (
    <section id="quality" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Why Stoneman" title={<>Quality you can taste, <span className="text-gradient">process you can trust</span></>}
          text="Every batch follows documented hygiene and quality checks – so your brand’s product is consistent from the first bottle to the ten-thousandth." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.08} className="h-full">
              <div className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition duration-500 hover:-translate-y-1 hover:bg-forest">
                <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full glow-lime-30 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/80 text-leaf shadow-md transition duration-500 group-hover:bg-lime group-hover:text-forest-900">
                  <w.icon size={26} />
                </span>
                <h3 className="relative mt-5 text-lg font-bold transition-colors duration-500 group-hover:text-white">{w.title}</h3>
                <p className="relative mt-2 leading-relaxed text-ink-600 transition-colors duration-500 group-hover:text-white/80">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
