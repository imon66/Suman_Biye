import { card } from '../data'
import SectionHead from './SectionHead'
import { Mandala, Spray } from './Ornaments'

function InfoRows({ rows }) {
  return (
    <dl className="info-list">
      {rows.map(([label, value]) => (
        <div className="info-row" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function PersonCard({ person, side }) {
  return (
    <article className={`person person--${side}`} data-reveal>
      <Spray className="person-spray" />
      <div className="arch-wrap">
        <div className="arch person-arch">
          <Mandala className="person-mandala" />
          <div className="arch-wrap person-photo">
            <div className="arch">
              <img
                src={person.photo}
                alt={person.name}
                loading="lazy"
                style={{
                  objectPosition: person.photoPosition,
                  transform: person.photoZoom ? `scale(${person.photoZoom})` : undefined,
                  transformOrigin: person.photoZoomOrigin,
                }}
              />
            </div>
          </div>
          <p className="person-label">{person.label}</p>
          <h3 className="person-name">{person.name}</h3>
          <InfoRows rows={person.family} />
          <p className="info-heading">ঠিকানা</p>
          <InfoRows rows={person.address} />
        </div>
      </div>
    </article>
  )
}

export default function Couple() {
  return (
    <section className="section couple" id="couple">
      <SectionHead title="বর ও কনে" />
      <PersonCard person={card.groom} side="groom" />
      <div className="and-medallion" data-reveal aria-hidden="true">
        <span>ও</span>
      </div>
      <PersonCard person={card.bride} side="bride" />
    </section>
  )
}
