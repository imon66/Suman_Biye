import { useCallback, useEffect, useRef, useState } from 'react'
import { card } from '../data'
import { toBn } from '../bn'
import SectionHead from './SectionHead'
import { Flower } from './Ornaments'
import { ChevronIcon, CloseIcon } from './Icons'

const TILTS = ['-4deg', '3deg', '2.5deg', '-3deg', '-2deg', '3.5deg']
const PIN_TONES = ['red', 'pink', 'yellow', 'red', 'pink', 'yellow']

function Pin({ tone }) {
  return (
    <svg className="polaroid-pin" viewBox="-14 -14 28 28" aria-hidden="true">
      <Flower r={12} tone={tone} petals={8} />
    </svg>
  )
}

function Lightbox({ photos, index, onClose, onNav }) {
  const closeRef = useRef(null)
  const startX = useRef(null)
  const photo = photos[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('is-locked')
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('is-locked')
    }
  }, [onClose, onNav])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onPointerDown={(e) => {
        startX.current = e.clientX
      }}
      onPointerUp={(e) => {
        if (startX.current == null) return
        const dx = e.clientX - startX.current
        startX.current = null
        if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1)
      }}
    >
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="বন্ধ করুন">
        <CloseIcon />
      </button>
      <figure className="lb-figure">
        <img key={photo.src} src={photo.src} alt={photo.caption} draggable="false" />
        <figcaption>
          {photo.caption}
          <span className="lb-count">
            {toBn(index + 1)} / {toBn(photos.length)}
          </span>
        </figcaption>
      </figure>
      <button type="button" className="lb-btn lb-prev" onClick={() => onNav(-1)} aria-label="আগের ছবি">
        <ChevronIcon dir="left" />
      </button>
      <button type="button" className="lb-btn lb-next" onClick={() => onNav(1)} aria-label="পরের ছবি">
        <ChevronIcon dir="right" />
      </button>
    </div>
  )
}

export default function Gallery() {
  const g = card.gallery
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback(
    (step) => setOpen((i) => (i == null ? i : (i + step + g.photos.length) % g.photos.length)),
    [g.photos.length],
  )

  const rows = []
  for (let i = 0; i < g.photos.length; i += 2) rows.push(g.photos.slice(i, i + 2))

  return (
    <section className="section gallery-sec" id="gallery">
      <SectionHead title={g.title} subtitle={g.subtitle} />
      <div className="board" data-reveal>
        {rows.map((row, r) => (
          <div className="board-row" key={r}>
            <svg className="board-string" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 2 Q 50 12 100 2" fill="none" stroke="#b58a3a" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
            </svg>
            {row.map((photo, c) => {
              const idx = r * 2 + c
              return (
                <button
                  type="button"
                  className="polaroid"
                  key={photo.src}
                  style={{ '--tilt': TILTS[idx % TILTS.length] }}
                  onClick={() => setOpen(idx)}
                  aria-label={`${photo.caption} — বড় করে দেখুন`}
                >
                  <Pin tone={PIN_TONES[idx % PIN_TONES.length]} />
                  <img src={photo.src} alt={photo.caption} loading="lazy" />
                  <span className="polaroid-caption">{photo.caption}</span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      {open != null && <Lightbox photos={g.photos} index={open} onClose={close} onNav={nav} />}
    </section>
  )
}
