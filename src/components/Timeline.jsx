import { timeline } from '../data/content'

export default function Timeline() {
  return (
    <section id="timeline" className="section timeline">
      <div className="section__inner">
        <h2 className="section__title">年表</h2>
        <p className="section__subtitle">Chronology</p>
        <ol className="timeline__list">
          {timeline.map((item) => (
            <li key={item.year} className="timeline__item">
              <span className="timeline__year">{item.year}</span>
              <p className="timeline__event">{item.event}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
