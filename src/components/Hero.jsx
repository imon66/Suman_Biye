import { card } from '../data'
import { Garland, Mandala, VineColumn, FlowerMound, Heart, Lotus, HangingStrand } from './Ornaments'

export default function Hero() {
  const { hero, couple } = card
  return (
    <section className="hero" id="hero">
      <Garland className="hero-garland" />
      <HangingStrand className="hero-strand hero-strand--l1" count={14} />
      <HangingStrand className="hero-strand hero-strand--r1" count={14} />
      <HangingStrand className="hero-strand hero-strand--l2" count={20} />
      <HangingStrand className="hero-strand hero-strand--r2" count={20} />
      <Lotus className="hero-lotus hero-lotus--l" leaf={false} />
      <Lotus className="hero-lotus hero-lotus--r" leaf={false} />

      <div className="arch-wrap hero-wrap" data-reveal>
        <div className="arch hero-arch">
          <img
            className="hero-photo"
            src={hero.photo}
            alt={`${couple.groomShort} ও ${couple.brideShort}`}
            fetchPriority="high"
          />
          <Mandala className="hero-mandala" />
          <VineColumn className="hero-vine hero-vine--l" />
          <VineColumn className="hero-vine hero-vine--r" />

          <div className="hero-text">
            <p className="hero-greeting">{hero.greeting}</p>
            <p className="hero-names">
              <span>{couple.groomShort}</span>
              <Heart className="hero-heart" />
              <span>{couple.brideShort}</span>
            </p>
            <h1 className="hero-title">{hero.title}</h1>
            <p className="hero-date">{hero.dateLine}</p>
            <p className="hero-en">{hero.englishDate}</p>
            <p className="hero-badge">{hero.badge}</p>
          </div>

          <FlowerMound className="hero-mound hero-mound--l" />
          <FlowerMound className="hero-mound hero-mound--r" />
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
