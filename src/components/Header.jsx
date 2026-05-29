import { navItems } from '../data/content'

export default function Header() {
  return (
    <header className="header">
      <a href="#" className="header__logo">
        <span className="header__logo-mark">N</span>
        <span className="header__logo-text">Nietzsche</span>
      </a>
      <nav className="header__nav" aria-label="メインナビゲーション">
        <ul>
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
