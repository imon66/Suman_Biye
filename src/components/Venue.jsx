import { card } from '../data'
import SectionHead from './SectionHead'
import { Spray } from './Ornaments'
import { BusIcon, CalendarIcon, PinIcon, TrainIcon } from './Icons'

const ROUTE_ICONS = { bus: BusIcon, train: TrainIcon }

export default function Venue() {
  const { events, venue, directions } = card
  return (
    <section className="section venue-sec" id="venue">
      <SectionHead title={events.title} />

      <div className="event-cards">
        {events.list.map((ev) => (
          <div className={`event-card${ev.highlight ? ' is-main' : ''}`} key={ev.name} data-reveal>
            <span className="event-icon">
              <CalendarIcon />
            </span>
            <h3 className="event-name">{ev.name}</h3>
            <p className="event-bn">{ev.bnDate}</p>
            <p className="event-en">{ev.enDate}</p>
            <p className="event-day">{ev.weekday}</p>
          </div>
        ))}
      </div>

      <div className="venue-grid">
      <div className="venue-card" data-reveal>
        <Spray className="venue-spray venue-spray--l" />
        <Spray className="venue-spray venue-spray--r" />
        <h2 className="section-title">{venue.title}</h2>
        <p className="venue-sub">{venue.subtitle}</p>
        <h3 className="venue-name">{venue.name}</h3>
        <p className="venue-addr">{venue.address}</p>

        <div className="arch-wrap map-wrap">
          <div className="arch map-arch">
            <iframe
              title={`${venue.name} — মানচিত্র`}
              src={venue.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <a className="pill-btn" href={venue.mapLink} target="_blank" rel="noopener noreferrer">
          <PinIcon className="pill-icon" />
          {venue.mapButton}
        </a>
      </div>

      <div className="directions" data-reveal>
        <h3 className="directions-title">{directions.title}</h3>
        <ul>
          {directions.routes.map((r) => {
            const Icon = ROUTE_ICONS[r.icon] || BusIcon
            return (
              <li className="route" key={r.from}>
                <span className="route-icon">
                  <Icon />
                </span>
                <div>
                  <p className="route-from">{r.from}</p>
                  <p className="route-text">{r.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      </div>
    </section>
  )
}
