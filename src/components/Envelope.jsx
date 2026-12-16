import { useEffect, useRef } from 'react'
import { card } from '../data'
import { Garland, Lotus, Mandala, Spray, WaxSeal, FloralDivider } from './Ornaments'

export default function Envelope({ ready, opening, onOpen, onDone }) {
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    if (!opening) return undefined
    const t = setTimeout(() => doneRef.current(), 2300)
    return () => clearTimeout(t)
  }, [opening])

  return (
    <section
      className={`envelope-screen${opening ? ' is-opening' : ''}`}
      aria-label={`${card.envelope.title} — নিমন্ত্রণ খাম`}
    >
      <div className="env-stage">
        <Garland className="env-garland" />
        <Spray className="env-spray env-spray--l" />
        <Spray className="env-spray env-spray--r" />
        <Lotus className="env-lotus env-lotus--l" />
        <Lotus className="env-lotus env-lotus--l2" leaf={false} />
        <Lotus className="env-lotus env-lotus--r" />
        <Lotus className="env-lotus env-lotus--r2" leaf={false} />

        {!ready && <p className="env-loading">{card.envelope.loading}</p>}

        <div className={`env-content${ready ? ' is-ready' : ''}`}>
          <Mandala className="env-mandala" />
          <h1 className="env-title">{card.envelope.title}</h1>
          <FloralDivider className="env-divider" />
          <p className="env-names">
            {card.couple.groomShort} <span>ও</span> {card.couple.brideShort}
          </p>

          <button
            type="button"
            className="env"
            onClick={onOpen}
            disabled={!ready || opening}
            aria-label="নিমন্ত্রণ খামটি খুলুন"
          >
            <span className="env-back" />
            <span className="env-letter">
              <span>{card.hero.title}</span>
            </span>
            <span className="env-pocket" />
            <span className="env-flap" />
            <span className="env-seal">
              <WaxSeal />
            </span>
          </button>

          <p className="env-hint">
            <span className="env-hint-dot" aria-hidden="true" />
            {card.envelope.hint}
          </p>
        </div>
      </div>
    </section>
  )
}
