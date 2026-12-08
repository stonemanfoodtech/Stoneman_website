/**
 * Page background – PERFORMANCE NOTES
 * • Scrolls with the page (absolute, not fixed), so glass cards never have to
 *   re-blur a moving layer behind them.
 * • Soft colour glows are radial-gradients – no CSS `filter: blur()` (very expensive).
 * • Nothing here animates: a static background keeps scrolling at 60fps.
 */
const GLOWS = [
  { top: '0%', left: '-10%', size: 700, color: 'rgba(76,175,125,0.28)' },
  { top: '6%', left: '70%', size: 620, color: 'rgba(168,198,74,0.30)' },
  { top: '22%', left: '-15%', size: 640, color: 'rgba(0,150,138,0.18)' },
  { top: '34%', left: '65%', size: 600, color: 'rgba(118,247,227,0.30)' },
  { top: '48%', left: '-10%', size: 620, color: 'rgba(168,198,74,0.22)' },
  { top: '60%', left: '70%', size: 640, color: 'rgba(76,175,125,0.22)' },
  { top: '74%', left: '5%', size: 600, color: 'rgba(118,247,227,0.25)' },
  { top: '86%', left: '60%', size: 640, color: 'rgba(0,150,138,0.18)' },
]

const LEAVES = [
  { top: '12%', left: '4%', size: 34, rot: -25, color: '#4CAF7D' },
  { top: '20%', left: '94%', size: 26, rot: 30, color: '#A8C64A' },
  { top: '38%', left: '3%', size: 30, rot: 15, color: '#00968A' },
  { top: '52%', left: '95%', size: 24, rot: -40, color: '#A8C64A' },
  { top: '66%', left: '2%', size: 28, rot: 20, color: '#4CAF7D' },
  { top: '80%', left: '93%', size: 32, rot: -15, color: '#00968A' },
]

export default function FloatingShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-white via-mint-50 to-mint-100">
      {GLOWS.map((g, i) => (
        <div key={i} className="absolute rounded-full"
          style={{ top: g.top, left: g.left, width: g.size, height: g.size, background: `radial-gradient(circle, ${g.color} 0%, transparent 68%)` }} />
      ))}
      {/* white light wash at the top */}
      <div className="absolute left-1/2 top-[-400px] h-[1200px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_60%)]" />
      <div className="absolute inset-0 grid-bg" />
      {LEAVES.map((l, i) => (
        <svg key={i} className="absolute opacity-50" style={{ top: l.top, left: l.left, width: l.size, height: l.size, transform: `rotate(${l.rot}deg)` }} viewBox="0 0 40 40" fill={l.color}>
          <path d="M20 2C29 9 34 16 34 23a14 14 0 0 1-28 0C6 16 11 9 20 2z" />
        </svg>
      ))}
    </div>
  )
}
