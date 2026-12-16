import { card } from '../data'
import { Diya, FloralDivider, Lotus, Mandala } from './Ornaments'

export default function Closing() {
  const { closing, couple, hero } = card
  return (
    <section className="closing" id="closing">
      <Mandala className="closing-mandala" />
      <Diya className="closing-diya closing-diya--l" />
      <Diya className="closing-diya closing-diya--r" />

      <div className="closing-text" data-reveal>
        <h2 className="closing-title">{closing.title}</h2>
        <p className="closing-line">{closing.line}</p>
        <FloralDivider className="closing-divider" />
        <p className="closing-label">{closing.inviteLabel}</p>
        <p className="closing-family">{closing.family}</p>
      </div>

      <div className="closing-photo-area" data-reveal>
        <div className="arch-wrap closing-photo">
          <div className="arch">
            <img
              src={closing.photo}
              alt={`${couple.groomShort} ও ${couple.brideShort}`}
              loading="lazy"
              style={{
                transform: closing.photoZoom ? `scale(${closing.photoZoom})` : undefined,
                transformOrigin: closing.photoZoomOrigin,
              }}
            />
          </div>
        </div>
        <Lotus className="closing-lotus closing-lotus--l" />
        <Lotus className="closing-lotus closing-lotus--r" />
      </div>

      <p className="closing-foot">
        {couple.groomShort} ও {couple.brideShort} · {hero.dateLine}
      </p>
    </section>
  )
}
