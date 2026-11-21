import { useEffect, useState } from 'react'

const NAV_LINKS = ['about', 'projects', 'skills', 'certificates', 'process', 'faq', 'contact']

function Navbar({ lang, t, theme, onToggleTheme, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const menuLabel = menuOpen
    ? lang === 'id'
      ? 'Tutup navigasi'
      : 'Close navigation'
    : lang === 'id'
      ? 'Buka navigasi'
      : 'Open navigation'

  return (
    <header className="navbar section-wrap">
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
        AF<span>.</span>
      </a>

      <nav
        id="primary-nav"
        className={menuOpen ? 'is-open' : ''}
        aria-label="Main navigation"
      >
        {t.nav.map((label, index) => (
          <a
            key={label}
            href={`#${NAV_LINKS[index]}`}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="site-tools">
        <button
          className="icon-btn"
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button
          className="icon-btn lang-btn"
          type="button"
          onClick={onToggleLang}
          aria-label="Switch language"
          title="Switch language"
        >
          {lang === 'id' ? 'EN' : 'ID'}
        </button>
      </div>

      <a className="nav-cta" href="#contact">
        {t.hero.talk.toUpperCase()} <span>↗</span>
      </a>

      <button
        className="icon-btn nav-toggle"
        type="button"
        aria-label={menuLabel}
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}

export default Navbar
