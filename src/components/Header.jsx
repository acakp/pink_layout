import { Link, NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../data/nav.js'
import './Header.css'

export default function Header() {
  return (
    <header className="header container">
      <Link className="header__logo" to="/">
        MODE
      </Link>
      <nav className="header__nav" aria-label="Основная навигация">
        {NAV_ITEMS.map(({ label, path }) => (
          <NavLink
            key={path}
            className="header__link"
            to={path}
            end={path === '/'}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <Link className="header__button" to="/collections">
        Начать
      </Link>
    </header>
  )
}
