import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Phone, Mail, MapPin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { COMPANY, SERVICE_OPTIONS } from '../data/content'
import { FlipButton, Reveal, SectionHeading } from './ui'

const GAS_URL = import.meta.env.VITE_GAS_URL
const initial = { name: '', email: '', phone: '', company: '', service: SERVICE_OPTIONS[0], message: '', website: '' }

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email'
  if (f.phone && !/^[+\d][\d\s-]{7,15}$/.test(f.phone)) e.phone = 'Enter a valid phone number'
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (min 10 characters)'
  return e
}

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    if (Object.keys(v).length) return
    if (!GAS_URL) { setStatus('error'); console.warn('VITE_GAS_URL is not set – see apps-script/README.md'); return }

    setStatus('sending')
    try {
      // Apps Script web apps don't return CORS headers for POST, so we send a
      // "simple" form-encoded request in no-cors mode. The script still receives it.
      await fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: new URLSearchParams({ ...form, page: window.location.href }).toString(),
      })
      setStatus('success')
      setForm(initial)
    } catch {
      setStatus('error')
    }
  }

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-2 block text-sm font-semibold text-forest-800">{label}</label>
      <input id={k} name={k} value={form[k]} onChange={set(k)} className="input" aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <p className="mt-1.5 text-xs font-medium text-berry">{errors[k]}</p>}
    </div>
  )

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Contact us" title={<>Let’s build your next <span className="text-gradient">food & beverage</span> project</>}
          text="Share your requirement for white labeling, contract manufacturing, R&D, machinery or consultation. Our team will get back to you within one working day." />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2">
            {[
              { icon: Phone, label: 'Call us', value: COMPANY.phone, href: COMPANY.phoneHref },
              { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
              { icon: MapPin, label: 'Visit our unit', value: COMPANY.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapsQuery)}` },
            ].map((c) => (
              <a key={c.label} href={c.href} target={c.icon === MapPin ? '_blank' : undefined} rel="noopener noreferrer"
                className="glass group flex items-start gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/70">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-leaf to-teal text-white shadow-md transition duration-300 group-hover:rotate-[-8deg] group-hover:from-lime group-hover:to-leaf group-hover:text-forest-900"><c.icon size={20} /></span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-widest text-teal">{c.label}</span>
                  <span className="mt-1 block break-words font-semibold text-forest-800">{c.value}</span>
                </span>
              </a>
            ))}
            <div className="glass overflow-hidden rounded-2xl p-1.5">
              <iframe
                title="Stoneman Food & Beverages location on Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.mapsQuery)}&output=embed`}
                className="h-60 w-full rounded-xl"
                loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form onSubmit={onSubmit} noValidate className="glass-strong relative rounded-3xl p-6 sm:p-8">
              {/* honeypot – hidden from people, catches bots */}
              <input type="text" name="website" value={form.website} onChange={set('website')} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="grid gap-5 sm:grid-cols-2">
                {field('name', 'Full name *', { placeholder: 'Your name', autoComplete: 'name' })}
                {field('email', 'Email *', { type: 'email', placeholder: 'you@company.com', autoComplete: 'email' })}
                {field('phone', 'Phone', { type: 'tel', placeholder: '+91 98xxxxxxx', autoComplete: 'tel' })}
                {field('company', 'Company / Brand', { placeholder: 'Company name', autoComplete: 'organization' })}
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-2 block text-sm font-semibold text-forest-800">I’m interested in</label>
                  <select id="service" name="service" value={form.service} onChange={set('service')} className="input appearance-none">
                    {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-forest-800">Your requirement *</label>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={set('message')} className="input resize-none"
                    placeholder="Product type, quantity, packaging, timeline…" aria-invalid={!!errors.message} />
                  {errors.message && <p className="mt-1.5 text-xs font-medium text-berry">{errors.message}</p>}
                </div>
              </div>

              <FlipButton type="submit" disabled={status === 'sending'} icon={status === 'sending' ? Loader2 : Send} className="mt-7 w-full sm:w-auto">
                {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
              </FlipButton>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status"
                    className="mt-5 flex items-center gap-2 rounded-xl bg-leaf/15 p-4 text-sm font-medium text-forest">
                    <CheckCircle2 size={18} /> Thank you! Your enquiry has been received. We’ll contact you shortly.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert"
                    className="mt-5 flex items-center gap-2 rounded-xl bg-berry/10 p-4 text-sm font-medium text-berry">
                    <AlertCircle size={18} /> Something went wrong. Please call {COMPANY.phone} or email {COMPANY.email}.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
