const items = ['Fruit Juice Manufacturing', 'Contract Manufacturing', 'Private Label Beverages', 'Recipe Formulation', 'Fruit Processing', 'Bottling & Packaging', 'Quality Testing', 'Made in Odisha']

export default function Marquee() {
  return (
    <div className="overflow-hidden py-3">
    <div className="relative -rotate-1 overflow-hidden bg-gradient-to-r from-forest via-teal to-forest py-4 text-white shadow-lift" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg font-bold uppercase tracking-wide sm:text-xl">
            {t}
            <svg viewBox="0 0 40 40" className="h-6 w-6" fill="#A8C64A"><path d="M20 2C29 9 34 16 34 23a14 14 0 0 1-28 0C6 16 11 9 20 2z" /></svg>
          </span>
        ))}
      </div>
    </div>
    </div>
  )
}
