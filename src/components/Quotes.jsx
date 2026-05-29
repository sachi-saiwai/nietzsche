import { quotes } from '../data/content'

export default function Quotes() {
  return (
    <section id="quotes" className="section quotes">
      <div className="section__inner">
        <h2 className="section__title">名言</h2>
        <p className="section__subtitle">Quotations</p>
        <ul className="quotes__list">
          {quotes.map((quote, i) => (
            <li key={i} className="quotes__item">
              <blockquote>
                <p className="quotes__text">「{quote.text}」</p>
                <footer className="quotes__source">— {quote.source}</footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
