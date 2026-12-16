import { useId } from 'react'

// সব অলংকরণ (মালা, ফুল, পদ্ম, মণ্ডলা, প্রদীপ) এখানে SVG দিয়ে আঁকা।

const C = {
  red: ['#7d0b22', '#c8142f', '#ef5466'],
  pink: ['#a3285e', '#e05a8f', '#f8b2cb'],
  yellow: ['#c97a00', '#f4ad12', '#ffdc5e'],
  orange: ['#c65400', '#f28a0c', '#ffc04a'],
  white: ['#cdb98f', '#fff4e0', '#fffdf8'],
  leaf: ['#2d6a2a', '#4c963b', '#79bd58'],
}

const range = (n) => Array.from({ length: n }, (_, i) => i)
const useSvgId = () => useId().replace(/[^a-zA-Z0-9]/g, '')

export function Flower({ x = 0, y = 0, r = 10, tone = 'red', petals = 8, rot = 0 }) {
  const [dark, mid, light] = C[tone]
  const step = 360 / petals
  const center = tone === 'yellow' || tone === 'orange' ? C.red[1] : C.yellow[1]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {range(petals).map((i) => (
        <ellipse
          key={`o${i}`}
          cy={-r * 0.52}
          rx={r * 0.36}
          ry={r * 0.52}
          fill={mid}
          stroke={dark}
          strokeWidth={Math.max(0.4, r * 0.045)}
          transform={`rotate(${step * i})`}
        />
      ))}
      {range(petals).map((i) => (
        <ellipse
          key={`i${i}`}
          cy={-r * 0.3}
          rx={r * 0.22}
          ry={r * 0.3}
          fill={light}
          transform={`rotate(${step * i + step / 2})`}
        />
      ))}
      <circle r={r * 0.2} fill={center} />
      <circle r={r * 0.08} fill={dark} opacity="0.55" />
    </g>
  )
}

export function Marigold({ x = 0, y = 0, r = 10, tone = 'orange' }) {
  const [dark, mid, light] = C[tone]
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 0.96} fill={dark} />
      {range(18).map((i) => (
        <ellipse key={`o${i}`} cy={-r * 0.62} rx={r * 0.22} ry={r * 0.36} fill={mid} transform={`rotate(${i * 20})`} />
      ))}
      {range(12).map((i) => (
        <ellipse key={`m${i}`} cy={-r * 0.38} rx={r * 0.2} ry={r * 0.28} fill={light} transform={`rotate(${i * 30 + 15})`} />
      ))}
      <circle r={r * 0.2} fill={mid} />
    </g>
  )
}

export function Leaf({ x = 0, y = 0, len = 14, rot = 0, light = false }) {
  const w = len * 0.42
  return (
    <path
      d={`M0 0 Q ${w} ${-len * 0.5} 0 ${-len} Q ${-w} ${-len * 0.5} 0 0 Z`}
      transform={`translate(${x} ${y}) rotate(${rot})`}
      fill={light ? C.leaf[2] : C.leaf[1]}
      stroke={C.leaf[0]}
      strokeWidth="0.6"
    />
  )
}

function Bud({ x, y, s = 1 }) {
  return (
    <path
      d="M0 0 C 5 4 5.5 10 0 15 C -5.5 10 -5 4 0 0 Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={C.pink[1]}
      stroke={C.pink[0]}
      strokeWidth="0.6"
    />
  )
}

// মাথার উপরের ফুলের মালা (তোরণ)
export function Garland({ className }) {
  const P0 = [14, 10]
  const P1 = [200, 92]
  const P2 = [386, 10]
  const pt = (t) => [
    (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0],
    (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1],
  ]
  const N = 17
  const tones = ['red', 'pink', 'yellow']
  const flowers = range(N).map((i) => {
    const [x, y] = pt(i / (N - 1))
    return { x, y, i }
  })
  const hangs = [0.2, 0.5, 0.8].map((t, k) => {
    const [x, y] = pt(t)
    return { x, y, len: k === 1 ? 46 : 34 }
  })

  return (
    <svg className={className} viewBox="0 -8 400 158" aria-hidden="true">
      <path d={`M${P0} Q${P1} ${P2}`} stroke="#b58a3a" strokeWidth="1.4" fill="none" />
      {[P0, P2].map(([x, y], k) => (
        <g key={k}>
          <path d={`M${x} ${y} l0 -8`} stroke="#d4a017" strokeWidth="2" />
          <circle cx={x} cy={y - 9} r="3" fill="none" stroke="#d4a017" strokeWidth="1.6" />
        </g>
      ))}
      {hangs.map(({ x, y, len }, k) => (
        <g key={k}>
          <line x1={x} y1={y} x2={x} y2={y + len} stroke="#b58a3a" strokeWidth="1.1" />
          <circle cx={x} cy={y + 14} r="3.6" fill={C.white[2]} stroke={C.white[0]} strokeWidth="0.6" />
          <circle cx={x} cy={y + 21} r="3.6" fill={C.white[2]} stroke={C.white[0]} strokeWidth="0.6" />
          <Leaf x={x} y={y + len - 4} len={11} rot={-140} />
          <Leaf x={x} y={y + len - 4} len={11} rot={140} light />
          <Flower x={x} y={y + len - 8} r={7.5} tone="pink" petals={6} />
          <Bud x={x} y={y + len} s={0.85} />
        </g>
      ))}
      {flowers.map((f) =>
        f.i % 2 === 0 ? <Leaf key={`l${f.i}`} x={f.x} y={f.y + 3} len={12} rot={f.i % 4 === 0 ? 145 : -145} /> : null,
      )}
      {flowers.map((f) =>
        tones[f.i % 3] === 'yellow' ? (
          <Marigold key={f.i} x={f.x} y={f.y} r={11} tone={f.i % 2 ? 'orange' : 'yellow'} />
        ) : (
          <Flower key={f.i} x={f.x} y={f.y} r={11} tone={tones[f.i % 3]} petals={9} rot={f.i * 17} />
        ),
      )}
    </svg>
  )
}

// শিরোনামের উপরের ফুলের রেখা
export function FloralDivider({ className }) {
  const leaves = [
    [26, 30, -70, false],
    [38, 27, -115, true],
    [50, 26, -62, false],
    [74, 24, -118, true],
    [96, 25, -60, false],
    [116, 24, -120, true],
  ]
  const mirror = leaves.map(([x, y, r, l]) => [260 - x, y, -r, l])
  return (
    <svg className={className} viewBox="0 0 260 56" aria-hidden="true">
      <path d="M14 30 Q 72 18 130 28 Q 188 18 246 30" stroke={C.leaf[0]} strokeWidth="1.3" fill="none" />
      {[...leaves, ...mirror].map(([x, y, r, l], i) => (
        <Leaf key={i} x={x} y={y} len={13} rot={r} light={l} />
      ))}
      <circle cx="18" cy="30" r="3" fill={C.white[2]} stroke={C.white[0]} strokeWidth="0.6" />
      <circle cx="242" cy="30" r="3" fill={C.white[2]} stroke={C.white[0]} strokeWidth="0.6" />
      <Flower x={62} y={27} r={6.5} tone="pink" petals={6} />
      <Flower x={198} y={27} r={6.5} tone="pink" petals={6} />
      <Marigold x={86} y={27} r={8.5} tone="yellow" />
      <Marigold x={174} y={27} r={8.5} tone="yellow" />
      <Flower x={107} y={28} r={9.5} tone="pink" petals={8} />
      <Flower x={153} y={28} r={9.5} tone="pink" petals={8} />
      <Flower x={130} y={28} r={16} tone="red" petals={10} />
    </svg>
  )
}

// পেছনের হালকা আলপনা (বাংলার চালগুঁড়ির আলপনার ধাঁচে):
// মাঝে পদ্ম, বিন্দুর মালা, পাপড়ির বৃত্ত, ঢেউ-খেলানো লতা, বাইরে ছোট পাপড়ির পাড়
const alponaPetal = (a, b, w) => {
  const m1 = a + (b - a) * 0.35
  const m2 = a + (b - a) * 0.8
  return `M0 ${-a} C ${w} ${-m1}, ${w * 0.7} ${-m2}, 0 ${-b} C ${-w * 0.7} ${-m2}, ${-w} ${-m1}, 0 ${-a} Z`
}

const scallopRing = (r, n) => {
  const pts = range(n + 1).map((i) => {
    const t = (i / n) * Math.PI * 2
    return [r * Math.cos(t), r * Math.sin(t)]
  })
  const bump = (Math.PI * r) / n
  return pts
    .map(([x, y], i) => (i === 0 ? `M${x.toFixed(2)} ${y.toFixed(2)}` : `A${bump.toFixed(2)} ${bump.toFixed(2)} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`))
    .join(' ')
}

export function Mandala({ className }) {
  return (
    <svg
      className={className}
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      {/* মাঝের পদ্ম */}
      {range(8).map((i) => (
        <path key={`c${i}`} d={alponaPetal(3, 21, 7)} transform={`rotate(${i * 45})`} />
      ))}
      {range(8).map((i) => (
        <path key={`ci${i}`} d={alponaPetal(3, 14, 4.5)} transform={`rotate(${i * 45 + 22.5})`} />
      ))}
      <circle r="3" fill="currentColor" />
      <circle r="24" />
      {/* বিন্দুর মালা */}
      {range(24).map((i) => {
        const t = (i / 24) * Math.PI * 2
        return <circle key={`d${i}`} cx={28 * Math.cos(t)} cy={28 * Math.sin(t)} r="1.3" fill="currentColor" stroke="none" />
      })}
      {/* পাপড়ির বৃত্ত, প্রতিটিতে মাঝের শিরা */}
      {range(12).map((i) => (
        <g key={`p${i}`} transform={`rotate(${i * 30})`}>
          <path d={alponaPetal(32, 54, 10)} />
          <path d="M0 -36 L0 -49" />
        </g>
      ))}
      <circle r="56" />
      {/* ঢেউ-খেলানো লতা */}
      <path d={scallopRing(60, 28)} />
      {/* বাইরের পাতা ও বিন্দু */}
      {range(16).map((i) => (
        <g key={`l${i}`} transform={`rotate(${i * 22.5})`}>
          <path d={alponaPetal(68, 86, 7)} />
          <path d={alponaPetal(72, 81, 3)} />
          <circle cx="0" cy="-77" r="1.2" fill="currentColor" stroke="none" transform="rotate(11.25)" />
        </g>
      ))}
      <circle r="89" />
      {/* বাইরের পাড় */}
      {range(40).map((i) => (
        <path key={`o${i}`} d={alponaPetal(90, 98, 3.2)} transform={`rotate(${i * 9})`} />
      ))}
    </svg>
  )
}

// দুই অংশের মাঝে লাল-সাদা আলপনার পাড় (লতা, পাতা, বিন্দু) ও মাঝে আলপনার পদ্ম
export function AlponaBand({ className }) {
  const id = useSvgId()
  const RED = '#a01f3d'
  const WHITE = '#fff8ec'
  return (
    <div className={className} aria-hidden="true">
      <svg className="alpona-band-svg" width="100%" height="34">
        <defs>
          <pattern id={`ab${id}`} width="48" height="34" patternUnits="userSpaceOnUse">
            <path d="M0 17 C 8 9, 16 9, 24 17 S 40 25, 48 17" fill="none" stroke={WHITE} strokeWidth="1.4" />
            <path d="M12 11 C 9.5 8.5, 10.2 6, 12 4.6 C 13.8 6, 14.5 8.5, 12 11 Z" fill={WHITE} />
            <path d="M36 23 C 33.5 25.5, 34.2 28, 36 29.4 C 37.8 28, 38.5 25.5, 36 23 Z" fill={WHITE} />
            <circle cx="12" cy="21" r="1.5" fill={WHITE} />
            <circle cx="36" cy="13" r="1.5" fill={WHITE} />
            <circle cx="24" cy="9" r="0.9" fill={WHITE} />
            <circle cx="0" cy="25" r="0.9" fill={WHITE} />
            <circle cx="48" cy="25" r="0.9" fill={WHITE} />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="34" rx="17" fill={RED} />
        <line x1="4%" x2="96%" y1="2.6" y2="2.6" stroke={WHITE} strokeWidth="1" strokeDasharray="1 3" strokeLinecap="round" />
        <line x1="4%" x2="96%" y1="31.4" y2="31.4" stroke={WHITE} strokeWidth="1" strokeDasharray="1 3" strokeLinecap="round" />
        <rect x="4%" y="0" width="92%" height="34" fill={`url(#ab${id})`} />
      </svg>
      <span className="alpona-medallion">
        <svg viewBox="-30 -30 60 60">
          <circle r="28.5" fill={RED} />
          <circle r="25.5" fill="none" stroke={WHITE} strokeWidth="1.2" />
          {range(16).map((i) => {
            const t = (i / 16) * Math.PI * 2
            return <circle key={`d${i}`} cx={22.5 * Math.cos(t)} cy={22.5 * Math.sin(t)} r="1" fill={WHITE} />
          })}
          {range(8).map((i) => (
            <path key={`p${i}`} d={alponaPetal(4, 19, 6)} transform={`rotate(${i * 45})`} fill={WHITE} />
          ))}
          {range(8).map((i) => (
            <path
              key={`q${i}`}
              d={alponaPetal(6, 14, 3.2)}
              transform={`rotate(${i * 45 + 22.5})`}
              fill="none"
              stroke={WHITE}
              strokeWidth="1"
            />
          ))}
          <circle r="4.2" fill={WHITE} />
          <circle r="2" fill={RED} />
        </svg>
      </span>
    </div>
  )
}

// পদ্মফুল
export function Lotus({ className, leaf = true }) {
  const id = useSvgId()
  const petal = (len, w) =>
    `M0 0 C ${-w} ${-len * 0.35} ${-w * 0.55} ${-len * 0.82} 0 ${-len} C ${w * 0.55} ${-len * 0.82} ${w} ${-len * 0.35} 0 0 Z`
  const front = `url(#lf${id})`
  const back = `url(#lb${id})`
  return (
    <svg className={className} viewBox="-72 -80 144 104" aria-hidden="true">
      <defs>
        <linearGradient id={`lf${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff1f6" />
          <stop offset="0.5" stopColor="#f7a3c2" />
          <stop offset="1" stopColor="#d8407c" />
        </linearGradient>
        <linearGradient id={`lb${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f9cfe0" />
          <stop offset="1" stopColor="#c02a66" />
        </linearGradient>
        <radialGradient id={`lp${id}`} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#8fcf6a" />
          <stop offset="1" stopColor="#2f7a35" />
        </radialGradient>
      </defs>
      {leaf && (
        <g>
          <ellipse cx="0" cy="10" rx="66" ry="13" fill={`url(#lp${id})`} />
          <path d="M0 10 L 22 -2" stroke="#2d6a2a" strokeWidth="1" />
          <ellipse cx="0" cy="10" rx="66" ry="13" fill="none" stroke="#2d6a2a" strokeWidth="0.8" />
        </g>
      )}
      <g transform="translate(0 6)">
        {[-108, 108].map((a) => (
          <path key={a} d={petal(42, 15)} transform={`rotate(${a})`} fill={back} stroke="#b8235f" strokeWidth="0.6" />
        ))}
        {[-80, 80, -54, 54].map((a) => (
          <path key={a} d={petal(52, 17)} transform={`rotate(${a})`} fill={back} stroke="#b8235f" strokeWidth="0.6" />
        ))}
        {[-30, 30].map((a) => (
          <path key={a} d={petal(64, 20)} transform={`rotate(${a})`} fill={front} stroke="#c13a74" strokeWidth="0.6" />
        ))}
        {[-13, 13].map((a) => (
          <path key={a} d={petal(68, 19)} transform={`rotate(${a})`} fill={front} stroke="#c13a74" strokeWidth="0.6" />
        ))}
        <path d={petal(72, 22)} fill={front} stroke="#c13a74" strokeWidth="0.6" />
        <path d="M0 -6 L0 -60" stroke="#fff" strokeOpacity="0.5" strokeWidth="1" />
      </g>
    </svg>
  )
}

// প্রদীপ
export function Diya({ className }) {
  const id = useSvgId()
  return (
    <svg className={className} viewBox="0 0 60 100" aria-hidden="true">
      <defs>
        <radialGradient id={`dg${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd36e" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd36e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`df${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f2542d" />
          <stop offset="0.45" stopColor="#ffb703" />
          <stop offset="1" stopColor="#fff7c2" />
        </linearGradient>
        <linearGradient id={`db${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8701a" />
          <stop offset="0.35" stopColor="#f6d27a" />
          <stop offset="0.7" stopColor="#c48a28" />
          <stop offset="1" stopColor="#8a5a14" />
        </linearGradient>
      </defs>
      <ellipse className="diya-glow" cx="30" cy="20" rx="24" ry="26" fill={`url(#dg${id})`} />
      <path className="diya-flame" d="M30 4 C 37 15 38 24 30 32 C 22 24 23 15 30 4 Z" fill={`url(#df${id})`} />
      <path d="M6 34 Q 30 29 54 34 Q 50 52 30 54 Q 10 52 6 34 Z" fill={`url(#db${id})`} />
      <ellipse cx="30" cy="34" rx="24" ry="3.6" fill="#7c4f10" />
      <path d="M26 54 L34 54 L33 75 L27 75 Z" fill={`url(#db${id})`} />
      <ellipse cx="30" cy="63" rx="7" ry="3" fill={`url(#db${id})`} />
      <path d="M14 92 Q 30 72 46 92 Z" fill={`url(#db${id})`} />
      <ellipse cx="30" cy="92" rx="16" ry="3.4" fill="#8a5a14" />
    </svg>
  )
}

// খিলানের দুই পাশে ঝোলানো গাঁদা ফুলের মালা (ট্যাবলেট / ল্যাপটপে)
export function HangingStrand({ className, count = 12 }) {
  const step = 24
  const h = count * step + 30
  return (
    <svg className={className} viewBox={`0 0 30 ${h}`} aria-hidden="true">
      <line x1="15" y1="0" x2="15" y2={count * step} stroke="#b58a3a" strokeWidth="1" />
      {range(count).map((i) =>
        i % 3 === 2 ? (
          <Flower key={i} x={15} y={14 + i * step} r={10} tone={i % 2 ? 'red' : 'pink'} petals={9} rot={i * 20} />
        ) : (
          <Marigold key={i} x={15} y={14 + i * step} r={11} tone={i % 2 ? 'orange' : 'yellow'} />
        ),
      )}
      <Bud x={15} y={count * step + 2} s={1.1} />
    </svg>
  )
}

// খিলানের দুই পাশের লতা
export function VineColumn({ className }) {
  const tones = ['red', 'pink', 'yellow', 'white']
  return (
    <svg className={className} viewBox="0 0 40 460" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
      <path
        d="M20 0 C 8 40, 32 80, 20 120 S 8 200, 20 240 S 32 320, 20 360 S 8 420, 20 460"
        stroke={C.leaf[0]}
        fill="none"
        strokeWidth="1.4"
      />
      {range(9).map((i) => {
        const y = 24 + i * 50
        const tone = tones[i % 4]
        return (
          <g key={i}>
            <Leaf x={20} y={y + 9} len={13} rot={i % 2 ? 62 : -62} />
            <Leaf x={20} y={y + 11} len={11} rot={i % 2 ? -118 : 118} light />
            {tone === 'yellow' ? (
              <Marigold x={20} y={y} r={8.5} />
            ) : (
              <Flower x={20} y={y} r={8.5} tone={tone} petals={tone === 'white' ? 6 : 8} rot={i * 23} />
            )}
          </g>
        )
      })}
    </svg>
  )
}

// নিচের কোণের ফুলের স্তূপ
export function FlowerMound({ className }) {
  const back = [
    [26, 40, 9, 'yellow'],
    [52, 34, 10, 'red'],
    [78, 30, 9, 'pink'],
    [104, 34, 10, 'yellow'],
    [130, 38, 9, 'red'],
  ]
  const front = [
    [12, 58, 12, 'red'],
    [38, 54, 13, 'pink'],
    [64, 58, 13, 'yellow'],
    [90, 50, 15, 'red'],
    [116, 58, 12, 'white'],
    [142, 54, 13, 'pink'],
  ]
  const draw = ([x, y, r, tone], i) =>
    tone === 'yellow' ? (
      <Marigold key={`${x}${y}`} x={x} y={y} r={r} />
    ) : (
      <Flower key={`${x}${y}`} x={x} y={y} r={r} tone={tone} petals={tone === 'white' ? 6 : 9} rot={i * 31} />
    )
  return (
    <svg className={className} viewBox="0 0 160 72" aria-hidden="true">
      {[
        [8, 46, -50],
        [30, 30, -20],
        [70, 22, 10],
        [118, 26, 30],
        [150, 42, 60],
        [96, 22, -15],
      ].map(([x, y, r], i) => (
        <Leaf key={i} x={x} y={y + 12} len={18} rot={r} light={i % 2 === 1} />
      ))}
      {back.map(draw)}
      {front.map(draw)}
    </svg>
  )
}

// কার্ডের কোণের ফুলের ডাল
export function Spray({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 90" aria-hidden="true">
      <path d="M8 86 C 18 60, 30 40, 58 14" stroke={C.leaf[0]} strokeWidth="1.6" fill="none" />
      <Leaf x={20} y={62} len={16} rot={-70} />
      <Leaf x={22} y={58} len={14} rot={20} light />
      <Leaf x={36} y={40} len={15} rot={-60} light />
      <Leaf x={40} y={36} len={13} rot={35} />
      <Flower x={58} y={16} r={13} tone="red" petals={9} />
      <Flower x={34} y={48} r={9} tone="pink" petals={8} rot={20} />
      <Flower x={16} y={70} r={7} tone="white" petals={6} />
    </svg>
  )
}

// গালার সিলমোহর
export function WaxSeal({ className }) {
  const id = useSvgId()
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`ws${id}`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#e0394a" />
          <stop offset="0.6" stopColor="#b0122a" />
          <stop offset="1" stopColor="#7a0818" />
        </radialGradient>
      </defs>
      <path
        d="M0 -46 C 14 -48 26 -42 34 -34 C 44 -26 48 -12 46 0 C 48 14 42 28 32 36 C 22 46 10 48 -2 46 C -16 48 -30 42 -38 32 C -46 22 -48 8 -46 -4 C -46 -18 -40 -30 -30 -38 C -22 -44 -10 -46 0 -46 Z"
        fill={`url(#ws${id})`}
      />
      <circle r="30" fill="none" stroke="#7a0818" strokeOpacity="0.55" strokeWidth="2" />
      <g fill="none" stroke="#7a0818" strokeOpacity="0.7" strokeWidth="1.6">
        {range(8).map((i) => (
          <ellipse key={i} cy="-12" rx="6" ry="11" transform={`rotate(${i * 45})`} />
        ))}
      </g>
      <circle r="5" fill="#7a0818" fillOpacity="0.6" />
      <ellipse cx="-14" cy="-20" rx="10" ry="5" fill="#fff" fillOpacity="0.18" transform="rotate(-30 -14 -20)" />
    </svg>
  )
}

// গোটানো চিঠি (স্ক্রোল)
export function ScrollRoll({ className }) {
  const id = useSvgId()
  return (
    <svg className={className} viewBox="0 0 300 130" aria-hidden="true">
      <defs>
        <linearGradient id={`sp${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e7c6" />
          <stop offset="0.35" stopColor="#fbf2dc" />
          <stop offset="0.7" stopColor="#e9d3a4" />
          <stop offset="1" stopColor="#cfae72" />
        </linearGradient>
        <radialGradient id={`se${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f3e1b8" />
          <stop offset="1" stopColor="#c9a466" />
        </radialGradient>
      </defs>
      <rect x="30" y="34" width="240" height="62" rx="8" fill={`url(#sp${id})`} />
      <ellipse cx="270" cy="65" rx="12" ry="31" fill="#e2c890" />
      <ellipse cx="30" cy="65" rx="13" ry="31" fill={`url(#se${id})`} />
      <ellipse cx="30" cy="65" rx="7" ry="17" fill="none" stroke="#b08a4a" strokeWidth="1.2" />
      <ellipse cx="30" cy="65" rx="3" ry="8" fill="none" stroke="#b08a4a" strokeWidth="1.2" />
      <g stroke="#c0182f" strokeWidth="3.4" fill="none" strokeLinecap="round">
        <path d="M143 34 C 141 54 141 76 143 96" />
        <path d="M157 34 C 159 54 159 76 157 96" />
        <path d="M150 56 C 130 40 118 58 140 62 C 146 63 150 60 150 56" />
        <path d="M150 56 C 170 40 182 58 160 62 C 154 63 150 60 150 56" />
        <path d="M148 60 C 140 80 132 96 126 118" />
        <path d="M152 60 C 160 80 170 96 178 116" />
      </g>
      <Leaf x={150} y={48} len={16} rot={-55} />
      <Leaf x={150} y={48} len={16} rot={55} light />
      <Flower x={150} y={50} r={11} tone="white" petals={6} />
    </svg>
  )
}

export function Heart({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 22" aria-hidden="true">
      <path
        d="M12 21 C 5 15 1 11 1 6.5 C 1 3.4 3.4 1 6.4 1 C 8.6 1 10.6 2.3 12 4.2 C 13.4 2.3 15.4 1 17.6 1 C 20.6 1 23 3.4 23 6.5 C 23 11 19 15 12 21 Z"
        fill="#c8142f"
      />
    </svg>
  )
}
