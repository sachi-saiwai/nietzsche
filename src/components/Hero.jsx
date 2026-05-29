import { profile } from '../data/content'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__years">{profile.years}</p>
        <h1 id="hero-title" className="hero__name">
          {profile.name}
        </h1>
        <p className="hero__name-en">{profile.nameEn}</p>
        <p className="hero__role">{profile.role}</p>
        <blockquote className="hero__quote">
          <p>{profile.tagline}</p>
        </blockquote>
        <a href="#about" className="hero__cta">
          探索する
        </a>
      </div>
      <div className="hero__portrait-wrap">
        <div className="hero__portrait-frame">
          <img
            src={profile.portrait}
            alt="フリードリヒ・ニーチェの肖像（約1875年）"
            className="hero__portrait"
            width={442}
            height={600}
            loading="eager"
          />
          <p className="hero__portrait-credit">{profile.portraitCredit}</p>
        </div>
        <div className="hero__ornament" aria-hidden="true" />
      </div>
    </section>
  )
}
