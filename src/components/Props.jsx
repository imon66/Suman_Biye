import { useId } from 'react'

// বাঙালি বিয়ের উপকরণ: প্রজাপতি, টোপর, মুকুট, মঙ্গলঘট, শঙ্খ, জোড়া মাছ, আলপনা

const useSvgId = () => useId().replace(/[^a-zA-Z0-9]/g, '')

const BUTTERFLY = {
  pink: ['#ffc2da', '#e0457f', '#8f1d4a'],
  orange: ['#ffe08f', '#f28a0c', '#a14a00'],
  purple: ['#e3cbff', '#9a63e0', '#4b2a86'],
}

// প্রজাপতি — বাঙালি বিয়ের শুভ প্রতীক (ডানা ঝাপটায়)
export function Butterfly({ className, hue = 'pink' }) {
  const id = useSvgId()
  const [light, mid, dark] = BUTTERFLY[hue] || BUTTERFLY.pink
  const wing = (
    <>
      <path
        d="M-1 -2 C -9 -21, -30 -21, -27 -6 C -25 2, -12 2, -1 0 Z"
        fill={`url(#bw${id})`}
        stroke={dark}
        strokeWidth="0.8"
      />
      <path d="M-1 1 C -12 4, -22 12, -16 19 C -10 24, -3 12, -1 3 Z" fill={`url(#bw${id})`} stroke={dark} strokeWidth="0.8" />
      <circle cx="-17" cy="-10" r="3.2" fill="#fff" opacity="0.75" />
      <circle cx="-22" cy="-6" r="1.4" fill="#fff" opacity="0.6" />
      <circle cx="-12" cy="11" r="2" fill="#fff" opacity="0.6" />
    </>
  )
  return (
    <svg className={className} viewBox="-30 -24 60 48" aria-hidden="true">
      <defs>
        <radialGradient id={`bw${id}`} cx="0.25" cy="0.45" r="0.85">
          <stop offset="0" stopColor={light} />
          <stop offset="0.65" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <g className="bfly-wing">{wing}</g>
      <g className="bfly-wing">
        <g transform="scale(-1 1)">{wing}</g>
      </g>
      <ellipse cx="0" cy="1" rx="1.7" ry="9" fill={dark} />
      <path d="M0 -7 Q -4 -16 -8 -18 M0 -7 Q 4 -16 8 -18" stroke={dark} fill="none" strokeWidth="0.8" />
      <circle cx="-8" cy="-18" r="1" fill={dark} />
      <circle cx="8" cy="-18" r="1" fill={dark} />
    </svg>
  )
}

// বরের টোপর
export function Topor({ className }) {
  const id = useSvgId()
  return (
    <svg className={className} viewBox="0 0 60 84" aria-hidden="true">
      <defs>
        <linearGradient id={`ts${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe4cc" />
          <stop offset="0.45" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#e6d6b4" />
        </linearGradient>
      </defs>
      <path d="M11 64 C 3 58 2 46 8 38 C 10 47 12 55 15 61 Z" fill={`url(#ts${id})`} stroke="#c49a4c" strokeWidth="0.8" />
      <path d="M49 64 C 57 58 58 46 52 38 C 50 47 48 55 45 61 Z" fill={`url(#ts${id})`} stroke="#c49a4c" strokeWidth="0.8" />
      <path d="M11 64 Q 30 71 49 64 L 32 10 Q 30 6 28 10 Z" fill={`url(#ts${id})`} stroke="#c49a4c" strokeWidth="1" />
      <g fill="none" stroke="#c8142f" strokeWidth="1">
        <path d="M15 52 Q 30 58 45 52" />
        <path d="M19 40 Q 30 45 41 40" />
        <path d="M23 28 Q 30 32 37 28" />
      </g>
      <g fill="#c49a4c">
        {[18, 24, 30, 36, 42].map((x) => (
          <circle key={x} cx={x} cy={x === 30 ? 56 : 55} r="1.1" />
        ))}
      </g>
      <path d="M30 42 l3.5 5 -3.5 5 -3.5 -5 Z" fill="#c8142f" />
      <path d="M30 30 l2.5 3.5 -2.5 3.5 -2.5 -3.5 Z" fill="#e05a8f" />
      <path d="M9 64 Q 30 73 51 64 L 51 70 Q 30 79 9 70 Z" fill="#fffaf0" stroke="#c49a4c" strokeWidth="0.9" />
      <path d="M10 67 Q 30 75.5 50 67" fill="none" stroke="#c8142f" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="30" cy="7" r="3.4" fill="#fff" stroke="#c49a4c" strokeWidth="0.9" />
      <path d="M30 3.6 L30 0" stroke="#c49a4c" strokeWidth="1" />
      <circle cx="30" cy="7" r="1.3" fill="#c8142f" />
    </svg>
  )
}

// কনের মুকুট
export function Mukut({ className }) {
  const id = useSvgId()
  return (
    <svg className={className} viewBox="0 0 70 52" aria-hidden="true">
      <defs>
        <linearGradient id={`ms${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#ecdcbc" />
        </linearGradient>
      </defs>
      <path
        d="M8 38 Q 11 20 18 31 Q 23 10 29 28 Q 35 0 41 28 Q 47 10 52 31 Q 59 20 62 38 Q 35 44 8 38 Z"
        fill={`url(#ms${id})`}
        stroke="#c49a4c"
        strokeWidth="1"
      />
      <g fill="#c8142f">
        <circle cx="18" cy="27" r="1.8" />
        <circle cx="29" cy="23" r="1.9" />
        <circle cx="35" cy="8" r="2.4" />
        <circle cx="41" cy="23" r="1.9" />
        <circle cx="52" cy="27" r="1.8" />
      </g>
      <path d="M35 22 l4 5 -4 5 -4 -5 Z" fill="#e05a8f" stroke="#c49a4c" strokeWidth="0.6" />
      <path d="M6 38 Q 35 45 64 38 L 63 45 Q 35 52 7 45 Z" fill="#fffaf0" stroke="#c49a4c" strokeWidth="0.9" />
      <path d="M8 41.5 Q 35 48.5 62 41.5" fill="none" stroke="#c8142f" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  )
}

// মঙ্গলঘট
export function Kalash({ className }) {
  const id = useSvgId()
  const leaf = 'M0 0 C 6 -8 6 -22 0 -34 C -6 -22 -6 -8 0 0 Z'
  return (
    <svg className={className} viewBox="0 0 80 112" aria-hidden="true">
      <defs>
        <linearGradient id={`kp${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9c3c14" />
          <stop offset="0.38" stopColor="#f0a066" />
          <stop offset="0.7" stopColor="#c8642c" />
          <stop offset="1" stopColor="#8a3410" />
        </linearGradient>
        <radialGradient id={`kc${id}`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#a5c46a" />
          <stop offset="1" stopColor="#5d7a2c" />
        </radialGradient>
      </defs>
      {[-62, -32, 0, 32, 62].map((a, i) => (
        <path
          key={a}
          d={leaf}
          transform={`translate(40 44) rotate(${a})`}
          fill={i % 2 ? '#4c963b' : '#2f7a35'}
          stroke="#22561f"
          strokeWidth="0.6"
        />
      ))}
      <ellipse cx="40" cy="30" rx="12" ry="13" fill={`url(#kc${id})`} />
      <path d="M36 18 Q 40 10 44 18" fill="none" stroke="#5d7a2c" strokeWidth="2" />
      <path d="M27 50 C 6 60 6 94 26 102 L 54 102 C 74 94 74 60 53 50 Z" fill={`url(#kp${id})`} />
      <rect x="30" y="42" width="20" height="9" rx="2" fill={`url(#kp${id})`} />
      <ellipse cx="40" cy="43" rx="15" ry="4" fill="#d9864a" stroke="#8a3410" strokeWidth="0.8" />
      <path d="M17 70 Q 40 80 63 70" fill="none" stroke="#c8142f" strokeWidth="2.4" />
      <g fill="#fff8ec">
        {[20, 27, 34, 40, 46, 53, 60].map((x, i) => (
          <circle key={x} cx={x} cy={i === 3 ? 87 : 85 + Math.abs(3 - i) * -0.6} r="1.8" />
        ))}
      </g>
      <path d="M33 88 Q 40 80 47 88 Q 40 96 33 88 Z" fill="none" stroke="#fff8ec" strokeWidth="1.3" />
      <ellipse cx="40" cy="103" rx="18" ry="4" fill="#7a2c0c" />
    </svg>
  )
}

// শঙ্খ
export function Shankha({ className }) {
  const id = useSvgId()
  return (
    <svg className={className} viewBox="0 0 84 52" aria-hidden="true">
      <defs>
        <linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="0.6" stopColor="#f3e7d2" />
          <stop offset="1" stopColor="#dccbab" />
        </linearGradient>
      </defs>
      <path
        d="M8 28 C 12 10, 44 4, 66 14 C 76 18, 82 24, 76 29 C 62 38, 32 46, 15 40 C 8 37, 6 32, 8 28 Z"
        fill={`url(#sk${id})`}
        stroke="#b99d6b"
        strokeWidth="1"
      />
      <path d="M14 33 C 28 28, 48 29, 64 27 C 52 36, 30 42, 17 38 Z" fill="#f4b6c8" stroke="#d88aa3" strokeWidth="0.6" />
      <g fill="none" stroke="#c8b38a" strokeWidth="0.9">
        <path d="M30 10 C 32 18, 32 24, 30 30" />
        <path d="M44 9 C 46 17, 46 24, 44 30" />
        <path d="M57 12 C 59 18, 59 24, 57 28" />
      </g>
      <circle cx="74" cy="22" r="3.6" fill="none" stroke="#b99d6b" strokeWidth="1" />
      <circle cx="74" cy="22" r="1.4" fill="#b99d6b" />
      <path d="M20 16 C 22 22, 22 30, 20 36" stroke="#c49a4c" strokeWidth="2.2" fill="none" />
    </svg>
  )
}

// জোড়া মাছ
export function FishPair({ className }) {
  const id = useSvgId()
  const fish = (
    <>
      <path d="M-24 0 C -14 -11, 4 -11, 12 0 C 4 11, -14 11, -24 0 Z" fill={`url(#fp${id})`} stroke="#9c2a12" strokeWidth="0.8" />
      <path d="M12 0 L 21 -8 L 19 0 L 21 8 Z" fill="#e2582a" stroke="#9c2a12" strokeWidth="0.8" />
      <g fill="none" stroke="#fff3d6" strokeWidth="0.8" opacity="0.8">
        <path d="M-6 -6 Q -2 0 -6 6" />
        <path d="M0 -6 Q 4 0 0 6" />
        <path d="M6 -4 Q 9 0 6 4" />
      </g>
      <circle cx="-17" cy="-2" r="1.8" fill="#fff" />
      <circle cx="-17" cy="-2" r="0.9" fill="#3a1208" />
    </>
  )
  return (
    <svg className={className} viewBox="-30 -26 60 52" aria-hidden="true">
      <defs>
        <linearGradient id={`fp${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7a23a" />
          <stop offset="1" stopColor="#d9481f" />
        </linearGradient>
      </defs>
      <g transform="translate(2 -10) rotate(-8)">{fish}</g>
      <g transform="translate(-2 10) rotate(-8) scale(-1 1)">{fish}</g>
    </svg>
  )
}

// দুই অংশের মাঝে আলপনার রেখা
export function AlponaStrip({ className }) {
  const id = useSvgId()
  return (
    <div className={className} aria-hidden="true">
      <svg width="100%" height="28">
        <defs>
          <pattern id={`ap${id}`} width="36" height="28" patternUnits="userSpaceOnUse">
            <path d="M18 5 C 23 10, 23 18, 18 23 C 13 18, 13 10, 18 5 Z" fill="none" stroke="#c49a4c" strokeWidth="1" />
            <circle cx="18" cy="14" r="2" fill="#d9487a" />
            <circle cx="0" cy="14" r="1.6" fill="#c49a4c" />
            <circle cx="36" cy="14" r="1.6" fill="#c49a4c" />
            <circle cx="9" cy="8" r="1" fill="#e8b4c8" />
            <circle cx="9" cy="20" r="1" fill="#e8b4c8" />
            <circle cx="27" cy="8" r="1" fill="#e8b4c8" />
            <circle cx="27" cy="20" r="1" fill="#e8b4c8" />
          </pattern>
        </defs>
        <line x1="0" x2="100%" y1="1" y2="1" stroke="#e8d3a3" />
        <line x1="0" x2="100%" y1="27" y2="27" stroke="#e8d3a3" />
        <rect width="100%" height="28" fill={`url(#ap${id})`} />
      </svg>
      <span className="alpona-knot">
        <svg viewBox="-14 -14 28 28">
          <circle r="12" fill="#fffaf5" stroke="#c49a4c" strokeWidth="1.2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse key={a} cy="-6" rx="2.4" ry="4.4" fill="#e05a8f" transform={`rotate(${a})`} />
          ))}
          <circle r="2.6" fill="#f4ad12" />
        </svg>
      </span>
    </div>
  )
}

// কলাগাছ (ছাদনাতলার চার কোণে যেমন থাকে)
export function BananaPlant({ className }) {
  const id = useSvgId()
  const leaf = 'M0 0 C 25 -18, 65 -22, 100 4 C 70 10, 30 10, 0 0 Z'
  const rib = 'M0 0 C 30 -6, 65 -8, 100 4'
  const tears = 'M38 -9 l3 8 M56 -10 l3 9 M72 -8 l2 8'
  const leaves = [
    { a: -58, s: 0.9, flip: false },
    { a: -28, s: 1.05, flip: false },
    { a: 6, s: 0.95, flip: false },
    { a: -58, s: 0.85, flip: true },
    { a: -26, s: 1.0, flip: true },
    { a: 10, s: 0.9, flip: true },
  ]
  return (
    <svg className={className} viewBox="0 0 220 300" aria-hidden="true">
      <defs>
        <linearGradient id={`bt${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6f8f2e" />
          <stop offset="0.5" stopColor="#b5cf6a" />
          <stop offset="1" stopColor="#5e7d26" />
        </linearGradient>
        <linearGradient id={`bl${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f7a35" />
          <stop offset="0.6" stopColor="#5aa13d" />
          <stop offset="1" stopColor="#8cc25a" />
        </linearGradient>
      </defs>
      {leaves.map(({ a, s, flip }, i) => (
        <g key={i} transform={`translate(110 118) ${flip ? 'scale(-1 1)' : ''} rotate(${a}) scale(${s})`}>
          <path d={leaf} fill={`url(#bl${id})`} stroke="#24602a" strokeWidth="0.8" />
          <path d={rib} fill="none" stroke="#d7e9a6" strokeWidth="1.2" />
          <path d={tears} stroke="#24602a" strokeWidth="0.8" />
        </g>
      ))}
      <path d="M108 120 C 106 84, 108 56, 112 34 C 114 56, 116 84, 114 120 Z" fill="#8cc25a" stroke="#24602a" strokeWidth="0.8" />
      <path d="M100 300 C 102 230, 104 170, 106 116 L 116 116 C 118 170, 120 230, 122 300 Z" fill={`url(#bt${id})`} />
      <g stroke="#4f6b1f" strokeWidth="0.8" opacity="0.6">
        <path d="M108 140 L108 296" />
        <path d="M114 140 L115 296" />
      </g>
      <path d="M102 238 Q 111 244 121 238" stroke="#c8142f" strokeWidth="3" fill="none" />
      <path d="M102 246 Q 111 252 121 246" stroke="#fff" strokeWidth="2.4" fill="none" />
    </svg>
  )
}

// হাতপাখা
export function HandFan({ className }) {
  return (
    <svg className={className} viewBox="-40 -40 80 116" aria-hidden="true">
      <path d="M-2 30 L-3 74 L3 74 L2 30 Z" fill="#a8742c" stroke="#7a4f14" strokeWidth="0.8" />
      <circle r="36" fill="#c8142f" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 12) * 36} cy={Math.sin((i * Math.PI) / 12) * 36} r="3.4" fill="#c8142f" />
      ))}
      <circle r="31" fill="#fff4dd" />
      <circle r="27" fill="#f4ad12" />
      <circle r="23" fill="#fff8ec" />
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cy="-13" rx="4.5" ry="9" fill="#e05a8f" transform={`rotate(${i * 45})`} />
      ))}
      <circle r="5" fill="#c8142f" />
      <circle r="2" fill="#f4ad12" />
    </svg>
  )
}

// পানপাতা
export function Paan({ className }) {
  return (
    <svg className={className} viewBox="-22 -26 44 50" aria-hidden="true">
      <path d="M0 -18 C 0 -22, 1 -24, 3 -25" stroke="#2f6a2c" strokeWidth="1.6" fill="none" />
      <path
        d="M0 -18 C -7 -23, -21 -18, -19 -4 C -17 8, -7 14, 0 23 C 7 14, 17 8, 19 -4 C 21 -18, 7 -23, 0 -18 Z"
        fill="#4c963b"
        stroke="#2d6a2a"
        strokeWidth="0.9"
      />
      <g fill="none" stroke="#9fd17a" strokeWidth="0.8">
        <path d="M0 -17 L0 20" />
        <path d="M0 -8 C -6 -10, -12 -8, -15 -3" />
        <path d="M0 -8 C 6 -10, 12 -8, 15 -3" />
        <path d="M0 2 C -5 1, -9 3, -11 7" />
        <path d="M0 2 C 5 1, 9 3, 11 7" />
      </g>
    </svg>
  )
}
