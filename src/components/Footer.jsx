import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react'
import { COMPANY, NAV, SERVICES } from '../data/content'

const BASE = import.meta.env.BASE_URL

export default function Footer() {
  return (
    <footer className="relative z-10 mt-10 overflow-hidden bg-forest-900 pt-16 text-white">
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-leaf/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-lime/20 blur-3xl" />
      <div className="container-x relative grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={`${BASE}logo-round.png`} alt="Stoneman Food and Beverages logo" width="72" height="72" loading="lazy" className="h-[72px] w-[72px] rounded-full bg-white p-1" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-extrabold">stoneman</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">Food & Beverages</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/65">India’s food & beverage manufacturing unit in Bhubaneswar, Odisha – white labeling, contract manufacturing, R&D support, machinery & equipment and consultation.</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest !text-lime">Company</h3>
          <ul className="space-y-2.5 text-sm text-white/70">{NAV.map((n) => <li key={n.href}><a href={n.href} className="transition hover:pl-1 hover:text-white">{n.label}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest !text-lime">Services</h3>
          <ul className="space-y-2.5 text-sm text-white/70">{SERVICES.map((s) => <li key={s.title}><a href="#services" className="transition hover:pl-1 hover:text-white">{s.title}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest !text-lime">Reach us</h3>
          <address className="space-y-3 text-sm not-italic text-white/70">
            <p className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-lime" /> {COMPANY.address}</p>
            <p><a href={COMPANY.phoneHref} className="flex gap-2 hover:text-white"><Phone size={16} className="text-lime" /> {COMPANY.phone}</a></p>
            <p><a href={`mailto:${COMPANY.email}`} className="flex gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0 text-lime" /> {COMPANY.email}</a></p>
          </address>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-6">
        <div className="container-x flex flex-col items-center justify-between gap-3 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <a href="#top" className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 transition hover:border-lime hover:bg-lime hover:text-forest-900">
            Back to top <ArrowUp size={14} className="transition group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
