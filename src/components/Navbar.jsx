import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { NAV, COMPANY } from '../data/content'
import { FlipButton } from './ui'
import { stopScroll, startScroll } from '../lib/smoothScroll'

const BASE = import.meta.env.BASE_URL

export function Logo({ className = 'h-9 sm:h-10' }) {
  return (
    <a href="#top" className="flex items-center" aria-label="Stoneman Food & Beverages – Home">
      <img src={`${BASE}logo-wordmark.png`} alt="Stoneman Foodtech logo" width="800" height="127" className={`w-auto ${className}`} />
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    open ? stopScroll() : startScroll()
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav aria-label="Main navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-6 ${scrolled ? 'glass-strong py-2.5' : 'border border-transparent py-4'}`}>
        <Logo />
        <ul className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/50 p-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}
                className={`relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${active === n.href ? 'bg-forest text-white shadow-md' : 'text-forest-800 hover:bg-white/80 hover:text-teal'}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <FlipButton href={COMPANY.phoneHref} icon={Phone} className="!px-5 !py-2.5 text-sm">Call Us</FlipButton>
        </div>
        <button onClick={() => setOpen(!open)} className="glass rounded-full p-2.5 text-forest lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }}
            className="glass-strong mx-auto mt-3 max-w-7xl rounded-2xl p-4 lg:hidden">
            <ul className="flex flex-col">
              {NAV.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3.5 font-display text-lg font-bold text-forest-800 transition hover:bg-white/80">{n.label}</a>
                </motion.li>
              ))}
              <li className="pt-3"><FlipButton href={COMPANY.phoneHref} icon={Phone} full>{COMPANY.phone}</FlipButton></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
