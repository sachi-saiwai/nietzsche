import { works } from '../data/content'

export default function Works() {
  return (
    <section id="works" className="section works">
      <div className="section__inner">
        <h2 className="section__title">主要著作</h2>
        <p className="section__subtitle">Major Works</p>
        <ul className="works__grid">
          {works.map((work) => (
            <li key={work.title} className="works__card">
              <div className="works__meta">
                <span className="works__year">{work.year}</span>
                <span className="works__period">{work.period}</span>
              </div>
              <h3 className="works__title">{work.title}</h3>
              <p className="works__title-en">{work.titleEn}</p>
              <p className="works__desc">{work.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
