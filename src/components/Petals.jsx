import { useMemo } from 'react'

const COLORS = ['#e05a8f', '#f8b2cb', '#c8142f', '#f4ad12', '#ef5466', '#ffc04a', '#f7a3c2']

export default function Petals() {
  const petals = useMemo(() => {
    const count = window.innerWidth < 420 ? 14 : 20
    return Array.from({ length: count }, (_, i) => ({
      left: Math.random() * 100,
      delay: -Math.random() * 18,
      dur: 11 + Math.random() * 10,
      size: 7 + Math.random() * 9,
      sway: (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 50),
      color: COLORS[i % COLORS.length],
    }))
  }, [])

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          style={{
            '--l': `${p.left}%`,
            '--d': `${p.delay}s`,
            '--t': `${p.dur}s`,
            '--s': `${p.size}px`,
            '--sw': `${p.sway}px`,
            '--c': p.color,
          }}
        />
      ))}
    </div>
  )
}
