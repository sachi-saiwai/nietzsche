import { bioParagraphs } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section__inner">
        <h2 className="section__title">略歴</h2>
        <p className="section__subtitle">Biography</p>
        <div className="about__body">
          {bioParagraphs.map((p, i) => (
            <p key={i} className="about__text">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
