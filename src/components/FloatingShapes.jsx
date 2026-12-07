import { useEffect, useRef } from 'react'

const Leaf = ({ className, color }) => (
  <svg className={className} viewBox="0 0 40 40" fill={color}><path d="M20 2C29 9 34 16 34 23a14 14 0 0 1-28 0C6 16 11 9 20 2z" /><path d="M20 10v28" stroke="white" strokeOpacity=".6" strokeWidth="1.5" /></svg>
)

/** Fixed background: white light glows, brand-colour blobs, floating leaves and a cursor spotlight. */
export default function FloatingShapes() {
  const spot = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (spot.current) spot.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div aria-hidden="true" className="noise pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-white via-mint-50 to-mint-100">
      {/* brand blobs */}
      <div className="absolute -left-40 -top-20 h-[34rem] w-[34rem] rounded-full bg-leaf/25 blur-[120px] animate-drift" />
      <div className="absolute -right-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-lime/30 blur-[120px] animate-drift [animation-delay:-5s]" />
      <div className="absolute bottom-[-10rem] left-1/4 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-[130px] animate-drift [animation-delay:-9s]" />
      <div className="absolute right-1/4 top-[60%] h-72 w-72 rounded-full bg-aqua/40 blur-[110px] animate-drift [animation-delay:-3s]" />

      {/* white light effect */}
      <div className="absolute left-1/2 top-[-20%] h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_60%)]" />
      <div className="absolute -left-1/4 top-0 h-[140%] w-1/2 rotate-[20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent blur-2xl" />
      <div className="absolute right-0 top-0 h-[140%] w-1/3 -rotate-[15deg] bg-gradient-to-r from-transparent via-white/50 to-transparent blur-2xl" />
      <div ref={spot} className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0)_65%)] transition-transform duration-300 ease-out will-change-transform" />

      <div className="absolute inset-0 grid-bg" />

      {/* floating leaves & dots */}
      <Leaf className="absolute left-[5%] top-[30%] h-9 w-9 rotate-[-25deg] opacity-60 animate-float" color="#4CAF7D" />
      <Leaf className="absolute right-[6%] top-[14%] h-7 w-7 rotate-[30deg] opacity-60 animate-float [animation-delay:-2s]" color="#A8C64A" />
      <Leaf className="absolute right-[12%] bottom-[14%] h-10 w-10 rotate-[15deg] opacity-50 animate-float [animation-delay:-4s]" color="#00968A" />
      <Leaf className="absolute left-[40%] bottom-[8%] h-6 w-6 rotate-[-40deg] opacity-50 animate-float [animation-delay:-1s]" color="#A8C64A" />
      <span className="absolute left-[18%] top-[70%] h-3 w-3 rounded-full bg-mango/70 animate-float [animation-delay:-3s]" />
      <span className="absolute right-[28%] top-[8%] h-2.5 w-2.5 rounded-full bg-teal/70 animate-float [animation-delay:-5s]" />
      <span className="absolute left-[55%] top-[45%] h-2 w-2 rounded-full bg-leaf/70 animate-float" />
    </div>
  )
}
