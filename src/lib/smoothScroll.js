import Lenis from 'lenis'

/**
 * Buttery smooth scrolling (desktop wheel / trackpad) with Lenis.
 * Touch devices keep native scrolling, which is already smooth and saves battery.
 * Anchor links (#about, #contact…) glide to their section with the navbar offset.
 */
let lenis = null

export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true })

  let raf = 0
  const loop = (time) => { lenis?.raf(time); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)

  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const id = a.getAttribute('href')
    const el = id === '#top' ? 0 : document.querySelector(id)
    if (el === null) return
    e.preventDefault()
    lenis.scrollTo(el) // navbar offset comes from CSS scroll-padding-top
    history.replaceState(null, '', id)
  }
  document.addEventListener('click', onClick)

  return () => {
    cancelAnimationFrame(raf)
    document.removeEventListener('click', onClick)
    lenis?.destroy()
    lenis = null
  }
}

export const stopScroll = () => lenis?.stop()
export const startScroll = () => lenis?.start()
