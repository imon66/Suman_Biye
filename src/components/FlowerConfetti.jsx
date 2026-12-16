import { useEffect, useRef } from 'react'

// স্ক্রিনে ছুঁলে ফুল, পাপড়ি আর ছোট্ট প্রজাপতি উড়ে বেরোয়।
// অন্য কোনো অংশ (যেমন ফুল সরানোর ক্যানভাস) থেকেও burst() ডাকা যায়।

let emit = null
export function burst(x, y, opts) {
  if (emit) emit(x, y, opts)
}

const PETALS = ['#e05a8f', '#f8b2cb', '#c8142f', '#ef5466', '#f4ad12', '#ffc04a', '#f28a0c']
const FLOWERS = [
  ['#f4ad12', '#c8142f'],
  ['#f28a0c', '#ffdc5e'],
  ['#e05a8f', '#ffdc5e'],
  ['#c8142f', '#f4ad12'],
  ['#fff4e0', '#f4ad12'],
  ['#f8b2cb', '#c8142f'],
]
const BUTTERFLIES = [
  ['#e0457f', '#ffc2da'],
  ['#f28a0c', '#ffe08f'],
  ['#9a63e0', '#e3cbff'],
  ['#c8142f', '#ffb0bb'],
]
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const rand = (a, b) => a + Math.random() * (b - a)
const MAX_PARTS = 420
const MAX_BUTTERFLIES = 28

function drawFlower(ctx, s, [petal, center]) {
  ctx.fillStyle = petal
  for (let k = 0; k < 5; k++) {
    ctx.rotate((Math.PI * 2) / 5)
    ctx.beginPath()
    ctx.ellipse(0, -s * 0.55, s * 0.38, s * 0.55, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.beginPath()
  ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2)
  ctx.fillStyle = center
  ctx.fill()
}

function drawPetal(ctx, s, color) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.ellipse(0, 0, s * 0.45, s, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'
  ctx.lineWidth = 0.8
  ctx.beginPath()
  ctx.moveTo(0, -s * 0.7)
  ctx.lineTo(0, s * 0.7)
  ctx.stroke()
}

function drawLeaf(ctx, s) {
  ctx.fillStyle = '#4c963b'
  ctx.beginPath()
  ctx.moveTo(0, s)
  ctx.quadraticCurveTo(s * 0.6, 0, 0, -s)
  ctx.quadraticCurveTo(-s * 0.6, 0, 0, s)
  ctx.fill()
}

// ছোট প্রজাপতি — দুই দিকের ডানা ঝাপটায়
function drawButterfly(ctx, s, [mid, light], flap) {
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.scale(side * flap, 1)
    ctx.fillStyle = mid
    ctx.beginPath()
    ctx.ellipse(s * 0.55, -s * 0.35, s * 0.6, s * 0.42, -0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(s * 0.42, s * 0.38, s * 0.38, s * 0.3, 0.6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = light
    ctx.beginPath()
    ctx.arc(s * 0.62, -s * 0.4, s * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  ctx.fillStyle = '#4a1630'
  ctx.beginPath()
  ctx.ellipse(0, 0, s * 0.09, s * 0.55, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#4a1630'
  ctx.lineWidth = 0.7
  ctx.beginPath()
  ctx.moveTo(0, -s * 0.5)
  ctx.quadraticCurveTo(-s * 0.2, -s * 0.85, -s * 0.35, -s * 0.95)
  ctx.moveTo(0, -s * 0.5)
  ctx.quadraticCurveTo(s * 0.2, -s * 0.85, s * 0.35, -s * 0.95)
  ctx.stroke()
}

function makePart(x, y, kind, power) {
  if (kind === 'butterfly') {
    return {
      kind,
      x,
      y,
      vx: rand(-1.6, 1.6),
      vy: rand(-3.2, -1.6),
      size: rand(7, 11),
      colors: pick(BUTTERFLIES),
      phase: rand(0, Math.PI * 2),
      life: 0,
      max: rand(150, 230),
    }
  }
  const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.6
  const sp = rand(3, 8) * power
  return {
    kind,
    x,
    y,
    vx: Math.cos(ang) * sp,
    vy: Math.sin(ang) * sp,
    rot: rand(0, Math.PI * 2),
    vr: rand(-0.12, 0.12),
    flip: rand(0.08, 0.22),
    size: kind === 'flower' ? rand(5.5, 10) : rand(4.5, 8.5),
    colors: kind === 'flower' ? pick(FLOWERS) : [pick(PETALS)],
    life: 0,
    max: rand(70, 120),
  }
}

export default function FlowerConfetti() {
  const canvasRef = useRef(null)
  const parts = useRef([])
  const raf = useRef(0)

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // সময়-ভিত্তিক গতি: ৬০Hz আর ১২০Hz দুই রকম ফোনেই একই গতিতে উড়বে
    let last = 0
    const tick = (now) => {
      const dt = last ? Math.min(3, (now - last) / 16.667) : 1
      last = now
      ctx.clearRect(0, 0, w, h)
      const list = parts.current
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i]
        p.life += dt
        const t = p.life / p.max
        if (t >= 1 || p.y > h + 40 || p.y < -60) {
          list.splice(i, 1)
          continue
        }
        const alpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1
        ctx.save()
        ctx.globalAlpha = alpha
        if (p.kind === 'butterfly') {
          p.vx = p.vx * Math.pow(0.98, dt) + rand(-0.18, 0.18) * dt
          p.vy = p.vy * Math.pow(0.985, dt) - 0.012 * dt
          p.x += p.vx * dt
          p.y += (p.vy + Math.sin(p.life * 0.12 + p.phase) * 0.6) * dt
          ctx.translate(p.x, p.y)
          ctx.rotate(Math.max(-0.5, Math.min(0.5, p.vx * 0.25)))
          const flap = 0.25 + 0.75 * Math.abs(Math.sin(p.life * 0.42 + p.phase))
          drawButterfly(ctx, p.size, p.colors, flap)
        } else {
          p.vx *= Math.pow(0.985, dt)
          p.vy = p.vy * Math.pow(0.985, dt) + 0.15 * dt
          p.x += p.vx * dt
          p.y += p.vy * dt
          p.rot += p.vr * dt
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.scale(Math.cos(p.life * p.flip), 1)
          if (p.kind === 'flower') drawFlower(ctx, p.size, p.colors)
          else if (p.kind === 'petal') drawPetal(ctx, p.size, p.colors[0])
          else drawLeaf(ctx, p.size)
        }
        ctx.restore()
      }
      raf.current = list.length ? requestAnimationFrame(tick) : 0
      if (!list.length) {
        ctx.clearRect(0, 0, w, h)
        last = 0
      }
    }

    emit = (x, y, { flowers = 12, butterflies = 2, power = 1 } = {}) => {
      if (reduce) return
      const list = parts.current
      for (let i = 0; i < flowers; i++) {
        const r = Math.random()
        list.push(makePart(x, y, r < 0.45 ? 'flower' : r < 0.9 ? 'petal' : 'leaf', power))
      }
      const alive = list.reduce((n, p) => n + (p.kind === 'butterfly'), 0)
      for (let i = 0; i < Math.min(butterflies, MAX_BUTTERFLIES - alive); i++) {
        list.push(makePart(x, y, 'butterfly', power))
      }
      if (list.length > MAX_PARTS) list.splice(0, list.length - MAX_PARTS)
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    }

    const onDown = (e) => emit(e.clientX, e.clientY, { flowers: 12, butterflies: 2 + (Math.random() < 0.5 ? 1 : 0) })

    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => {
      emit = null
      window.removeEventListener('resize', size)
      window.removeEventListener('pointerdown', onDown)
      cancelAnimationFrame(raf.current)
      raf.current = 0
    }
  }, [])

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />
}
