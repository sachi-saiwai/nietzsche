import { useState } from 'react'
import {
  philosophyIntro,
  philosophyPeriods,
  concepts,
  moralityComparison,
  nihilismTypes,
  critiques,
  influences,
  conceptCategories,
} from '../data/philosophy'

function PhilosophyIntro() {
  return (
    <div id="philosophy-overview" className="philosophy-block">
      <h3 className="philosophy-block__title">{philosophyIntro.title}</h3>
      {philosophyIntro.paragraphs.map((p, i) => (
        <p key={i} className="philosophy-block__text">
          {p}
        </p>
      ))}
      <div className="philosophy-questions">
        <h4 className="philosophy-questions__label">核心的な問い</h4>
        <ul>
          {philosophyIntro.centralQuestions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function PhilosophyPeriods() {
  return (
    <div id="philosophy-periods" className="philosophy-block">
      <h3 className="philosophy-block__title">思想の三期</h3>
      <p className="philosophy-block__lead">
        ニーチェの思想は一貫しているが、関心と文体は時代とともに変化した。
      </p>
      <div className="periods__grid">
        {philosophyPeriods.map((period) => (
          <article key={period.id} className="periods__card">
            <span className="periods__label">{period.label}</span>
            <span className="periods__years">{period.years}</span>
            <h4 className="periods__title">{period.title}</h4>
            <p className="periods__desc">{period.desc}</p>
            <div className="periods__themes">
              {period.themes.map((t) => (
                <span key={t} className="periods__tag">
                  {t}
                </span>
              ))}
            </div>
            <p className="periods__works-label">主要著作</p>
            <ul className="periods__works">
              {period.works.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

function ConceptExplorer() {
  const [activeId, setActiveId] = useState(concepts[0].id)
  const [category, setCategory] = useState('すべて')

  const filtered =
    category === 'すべて'
      ? concepts
      : concepts.filter((c) => c.category === category)

  const active =
    filtered.find((c) => c.id === activeId) ?? filtered[0] ?? concepts[0]

  const setCategoryAndFilter = (cat) => {
    setCategory(cat)
    const next =
      cat === 'すべて' ? concepts : concepts.filter((c) => c.category === cat)
    if (!next.some((c) => c.id === activeId)) {
      setActiveId(next[0]?.id ?? concepts[0].id)
    }
  }

  const selectConcept = (id) => {
    setActiveId(id)
    document.getElementById('concept-detail')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  return (
    <div id="philosophy-concepts" className="philosophy-block">
      <h3 className="philosophy-block__title">概念を深く読む</h3>
      <p className="philosophy-block__lead">
        左の一覧から概念を選ぶと、詳しい解説が表示されます。
      </p>

      <div className="concept-filter" role="tablist" aria-label="概念のカテゴリ">
        {conceptCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`concept-filter__btn${category === cat ? ' concept-filter__btn--active' : ''}`}
            onClick={() => setCategoryAndFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="explorer">
        <aside className="explorer__sidebar" aria-label="概念一覧">
          <ul className="explorer__list">
            {filtered.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className={`explorer__item${activeId === c.id ? ' explorer__item--active' : ''}`}
                  onClick={() => selectConcept(c.id)}
                  aria-current={activeId === c.id ? 'true' : undefined}
                >
                  <span className="explorer__term">{c.term}</span>
                  <span className="explorer__term-de">{c.termDe}</span>
                  <span className="explorer__cat">{c.category}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <article id="concept-detail" className="explorer__detail" aria-live="polite">
          <header className="explorer__detail-header">
            <span className="explorer__detail-cat">{active.category}</span>
            <h4 className="explorer__detail-title">{active.term}</h4>
            <p className="explorer__detail-de">{active.termDe}</p>
          </header>

          <p className="explorer__summary">{active.summary}</p>

          <div className="explorer__body">
            {active.detail.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <blockquote className="explorer__quote">
            <p>「{active.quote.text}」</p>
            <footer>— {active.quote.source}</footer>
          </blockquote>

          <div className="explorer__meta">
            <div className="explorer__meta-block">
              <h5>関連著作</h5>
              <ul>
                {active.relatedWorks.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            {active.relatedIds?.length > 0 && (
              <div className="explorer__meta-block">
                <h5>関連する概念</h5>
                <div className="explorer__related">
                  {active.relatedIds.map((rid) => {
                    const rel = concepts.find((c) => c.id === rid)
                    if (!rel) return null
                    return (
                      <button
                        key={rid}
                        type="button"
                        className="explorer__related-btn"
                        onClick={() => selectConcept(rid)}
                      >
                        {rel.term}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          <aside className="explorer__misconception">
            <h5>よくある誤解</h5>
            <p>{active.misconception}</p>
          </aside>
        </article>
      </div>
    </div>
  )
}

function MoralitySection() {
  return (
    <div id="philosophy-morality" className="philosophy-block">
      <h3 className="philosophy-block__title">{moralityComparison.title}</h3>
      <p className="philosophy-block__lead">{moralityComparison.intro}</p>
      <div className="morality-table-wrap">
        <table className="morality-table">
          <thead>
            <tr>
              <th scope="col">観点</th>
              <th scope="col">主人道徳</th>
              <th scope="col">奴隷道徳</th>
            </tr>
          </thead>
          <tbody>
            {moralityComparison.rows.map((row) => (
              <tr key={row.aspect}>
                <th scope="row">{row.aspect}</th>
                <td>{row.master}</td>
                <td>{row.slave}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function NihilismSection() {
  return (
    <div id="philosophy-nihilism" className="philosophy-block">
      <h3 className="philosophy-block__title">虚無主義とその克服</h3>
      <p className="philosophy-block__lead">
        ニーチェは、西洋文化の危機を「虚無主義」として診断し、その段階を三つに分けて考えた。
      </p>
      <ol className="nihilism__steps">
        {nihilismTypes.map((item, i) => (
          <li key={item.type} className="nihilism__step">
            <span className="nihilism__step-num">{i + 1}</span>
            <div>
              <h4 className="nihilism__step-title">{item.type}</h4>
              <p className="nihilism__step-desc">{item.desc}</p>
              <p className="nihilism__step-example">
                <strong>例：</strong>
                {item.example}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function CritiquesSection() {
  return (
    <div id="philosophy-critiques" className="philosophy-block">
      <h3 className="philosophy-block__title">ニーチェの批判対象</h3>
      <ul className="critiques__list">
        {critiques.map((c) => (
          <li key={c.target} className="critiques__item">
            <h4 className="critiques__target">{c.target}</h4>
            <p className="critiques__desc">{c.desc}</p>
            <p className="critiques__works">
              関連：{c.works.join(' · ')}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function InfluencesSection() {
  return (
    <section id="influence" className="section influences">
      <div className="section__inner">
        <h2 className="section__title">影響と受容</h2>
        <p className="section__subtitle">Influence & Reception</p>
        <div className="influences__grid">
          <div>
            <h3 className="influences__heading">影響を受けた思想家</h3>
            <ul className="influences__list">
              {influences.predecessors.map((p) => (
                <li key={p.name} className="influences__item">
                  <strong>{p.name}</strong>
                  <span>{p.relation}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="influences__heading">後世への影響</h3>
            <ul className="influences__list">
              {influences.successors.map((s) => (
                <li key={s.name} className="influences__item">
                  <strong>{s.name}</strong>
                  <span>{s.relation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const philosophyNav = [
  { id: 'philosophy-overview', label: '概要' },
  { id: 'philosophy-periods', label: '三期' },
  { id: 'philosophy-concepts', label: '概念' },
  { id: 'philosophy-morality', label: '道徳' },
  { id: 'philosophy-nihilism', label: '虚無' },
  { id: 'philosophy-critiques', label: '批判' },
]

export default function PhilosophyHub() {
  return (
    <>
      <section id="philosophy" className="section philosophy">
        <div className="section__inner">
          <h2 className="section__title">思想</h2>
          <p className="section__subtitle">Philosophy</p>

          <nav className="philosophy-subnav" aria-label="思想セクション内ナビ">
            <ul>
              {philosophyNav.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <PhilosophyIntro />
          <PhilosophyPeriods />
          <ConceptExplorer />
          <MoralitySection />
          <NihilismSection />
          <CritiquesSection />
        </div>
      </section>
      <InfluencesSection />
    </>
  )
}
