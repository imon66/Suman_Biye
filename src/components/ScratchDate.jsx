import { useCallback, useEffect, useRef, useState } from 'react'
import { card } from '../data'
import { toBn } from '../bn'
import SectionHead from './SectionHead'
import { FingerIcon } from './Icons'
import { burst } from './FlowerConfetti'

const PALETTES = [
  ['#c8142f', '#ef5466', '#7d0b22'],
  ['#e05a8f', '#f8b2cb', '#a3285e'],
  ['#f4ad12', '#ffdc5e', '#c97a00'],
  ['#f28a0c', '#ffc04a', '#c65400'],
  ['#fff4e0', '#ffffff', '#cdb98f'],
  ['#d6336c', '#ff8fb3', '#8f1d4a'],
]
const LEAVES = ['#2d6a2a', '#4c963b', '#79bd58']
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function drawFlower(ctx, x, y, r) {
  const [mid, light, dark] = pick(PALETTES)
  const n = 6 + Math.floor(Math.random() * 4)
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(Math.random() * Math.PI)
  for (let i = 0; i < n; i++) {
    ctx.rotate((Math.PI * 2) / n)
    ctx.beginPath()
    ctx.ellipse(0, -r * 0.52, r * 0.36, r * 0.52, 0, 0, Math.PI * 2)
    ctx.fillStyle = mid
    ctx.fill()
    ctx.lineWidth = Math.max(0.6, r * 0.04)
    ctx.strokeStyle = dark
    ctx.stroke()
  }
  ctx.rotate(Math.PI / n)
  for (let i = 0; i < n; i++) {
    ctx.rotate((Math.PI * 2) / n)
    ctx.beginPath()
    ctx.ellipse(0, -r * 0.3, r * 0.22, r * 0.3, 0, 0, Math.PI * 2)
    ctx.fillStyle = light
    ctx.fill()
  }
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2)
  ctx.fillStyle = mid === '#f4ad12' || mid === '#f28a0c' ? '#c8142f' : '#f4ad12'
  ctx.fill()
  ctx.restore()
}

function drawLeaf(ctx, x, y, len) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(Math.random() * Math.PI * 2)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(len * 0.45, -len * 0.5, 0, -len)
  ctx.quadraticCurveTo(-len * 0.45, -len * 0.5, 0, 0)
  ctx.fillStyle = pick(LEAVES)
  ctx.fill()
  ctx.restore()
}

function paintCover(ctx, w, h) {
  ctx.globalCompositeOperation = 'source-over'
  const g = ctx.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#f9d9e2')
  g.addColorStop(1, '#f1bccb')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  const cell = Math.max(30, Math.min(w, h) / 7)
  for (let i = 0; i < (w * h) / (cell * cell) * 1.6; i++) {
    drawLeaf(ctx, Math.random() * w, Math.random() * h, cell * (0.5 + Math.random() * 0.4))
  }
  for (let y = -cell * 0.3; y < h + cell; y += cell * 0.78) {
    for (let x = -cell * 0.3; x < w + cell; x += cell * 0.78) {
      const jx = x + (Math.random() - 0.5) * cell * 0.55
      const jy = y + (Math.random() - 0.5) * cell * 0.55
      drawFlower(ctx, jx, jy, cell * (0.44 + Math.random() * 0.3))
    }
  }
  for (let i = 0; i < (w * h) / (cell * cell) * 0.7; i++) {
    drawFlower(ctx, Math.random() * w, Math.random() * h, cell * (0.22 + Math.random() * 0.16))
  }
}

function ScratchCanvas({ revealed, onReveal }) {
  const canvasRef = useRef(null)
  const state = useRef({ drawing: false, last: null, moves: 0, width: 0, done: false })
  const revealRef = useRef(onReveal)
  revealRef.current = onReveal

  const paint = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || state.current.done) return
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || Math.abs(rect.width - state.current.width) < 2) return
    state.current.width = rect.width
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
    canvas.width = Math.round(rect.width * dpr)
    canvas.height = Math.round(rect.height * dpr)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    paintCover(ctx, rect.width, rect.height)
  }, [])

  useEffect(() => {
    paint()
    const ro = new ResizeObserver(() => paint())
    if (canvasRef.current) ro.observe(canvasRef.current)
    return () => ro.disconnect()
  }, [paint])

  useEffect(() => {
    if (revealed) state.current.done = true
  }, [revealed])

  const pos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width }
  }

  const scratch = (a, b) => {
    const ctx = canvasRef.current.getContext('2d', { willReadFrequently: true })
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(38, b.w * 0.14)
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x + 0.01, b.y)
    ctx.stroke()
  }

  const check = () => {
    const canvas = canvasRef.current
    if (!canvas || state.current.done) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += 4 * 23) {
      total++
      if (data[i] < 40) clear++
    }
    if (total && clear / total > 0.48) {
      state.current.done = true
      revealRef.current()
    }
  }

  const onPointerDown = (e) => {
    if (state.current.done) return
    state.current.drawing = true
    canvasRef.current.setPointerCapture?.(e.pointerId)
    const p = pos(e)
    state.current.last = p
    scratch(p, p)
  }
  const onPointerMove = (e) => {
    if (!state.current.drawing) return
    const p = pos(e)
    scratch(state.current.last, p)
    state.current.last = p
    state.current.moves += 1
    if (state.current.moves % 6 === 0) {
      burst(e.clientX, e.clientY, { flowers: 3, butterflies: state.current.moves % 24 === 0 ? 1 : 0, power: 0.6 })
    }
    if (state.current.moves % 12 === 0) check()
  }
  const onPointerUp = () => {
    if (!state.current.drawing) return
    state.current.drawing = false
    check()
  }

  return (
    <canvas
      ref={canvasRef}
      className={`scratch-canvas${revealed ? ' is-cleared' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      aria-hidden="true"
    />
  )
}

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    done: diff === 0,
    parts: [
      [Math.floor(diff / 864e5), 'দিন'],
      [Math.floor(diff / 36e5) % 24, 'ঘণ্টা'],
      [Math.floor(diff / 6e4) % 60, 'মিনিট'],
      [Math.floor(diff / 1e3) % 60, 'সেকেন্ড'],
    ],
  }
}

function Countdown({ active }) {
  const { done, parts } = useCountdown(card.countdownTarget)
  if (done) {
    return <p className="countdown-done">{card.countdownDone}</p>
  }
  return (
    <div className={`countdown${active ? '' : ' is-dim'}`} role="timer" aria-live="off">
      {parts.map(([value, label]) => (
        <div className="cd-box" key={label}>
          <span className="cd-num">{toBn(value, 2)}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

export default function ScratchDate() {
  const s = card.scratch
  const [revealed, setRevealed] = useState(false)
  const [gone, setGone] = useState(false)

  const frameRef = useRef(null)

  useEffect(() => {
    if (!revealed) return undefined
    const r = frameRef.current?.getBoundingClientRect()
    if (r) burst(r.left + r.width / 2, r.top + r.height * 0.45, { flowers: 30, butterflies: 4, power: 1.2 })
    const t = setTimeout(() => setGone(true), 1000)
    return () => clearTimeout(t)
  }, [revealed])

  return (
    <section className="section scratch-sec" id="date">
      <SectionHead title={s.title} subtitle={s.subtitle} />

      <div className="scratch-wrap" data-reveal ref={frameRef}>
        <div className="arch-wrap">
          <div className="arch scratch-arch">
            <div className="date-reveal" aria-label={`${s.day}ই ${s.month} ${s.year}, ${s.weekday}`}>
              <p className="dr-month">{s.month}</p>
              <p className="dr-day">{s.day}</p>
              <p className="dr-year">{s.year}</p>
              <p className="dr-en">{s.englishDate}</p>
              <p className="dr-week">{s.weekday}</p>
            </div>
            {!gone && <ScratchCanvas revealed={revealed} onReveal={() => setRevealed(true)} />}
            {!revealed && (
              <p className="scratch-hint" aria-hidden="true">
                <FingerIcon className="scratch-finger" />
                {s.fingerHint}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`link-btn${revealed ? ' is-hidden' : ''}`}
        onClick={() => setRevealed(true)}
        tabIndex={revealed ? -1 : 0}
      >
        {s.clearAll}
      </button>

      <Countdown active={revealed} />
    </section>
  )
}
