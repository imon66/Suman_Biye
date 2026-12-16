import { useEffect, useState } from 'react'
import { card } from '../data'
import SectionHead from './SectionHead'
import { Diya, FloralDivider, Mandala, ScrollRoll } from './Ornaments'

export default function Letter() {
  const l = card.letter
  const [shown, setShown] = useState(false)
  const [unrolled, setUnrolled] = useState(false)

  useEffect(() => {
    if (!shown) return undefined
    let raf2
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setUnrolled(true))
    })
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
  }, [shown])

  return (
    <section className="section letter-sec" id="letter">
      <SectionHead title={l.title} subtitle={l.subtitle} />

      {!shown ? (
        <button type="button" className="scroll-btn" onClick={() => setShown(true)} data-reveal>
          <ScrollRoll className="scroll-svg" />
          <span className="scroll-cta">{l.openLabel}</span>
        </button>
      ) : (
        <div className={`parchment${unrolled ? ' is-open' : ''}`}>
          <div className="rod" aria-hidden="true" />
          <div className="parchment-roll">
            <div>
              <div className="parchment-body">
                <Mandala className="parchment-mandala" />
                <h3 className="letter-heading">{l.heading}</h3>
                <FloralDivider className="letter-divider" />
                <p className="letter-salute">{l.salutation}</p>
                {l.paragraphs.map((p) => (
                  <p className="letter-para" key={p.slice(0, 24)}>
                    {p}
                  </p>
                ))}
                <div className="letter-sign">
                  <span>{l.signLabel}</span>
                  <strong>{l.signName}</strong>
                </div>
                <div className="letter-diyas" aria-hidden="true">
                  <Diya className="diya" />
                  <Diya className="diya diya--big" />
                  <Diya className="diya" />
                </div>
              </div>
            </div>
          </div>
          <div className="rod" aria-hidden="true" />
        </div>
      )}
    </section>
  )
}
