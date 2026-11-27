import { useEffect, useState } from 'react'

const ID_LABELS = ['Tentang', 'Proyek', 'Keahlian', 'Sertifikat', 'Proses', 'FAQ', 'Kontak']
const LINKS = ['#about', '#projects', '#skills', '#certificates', '#process', '#faq', '#contact']

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

export default function Navbar({ lang, theme, onToggleLang, onToggleTheme, t }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const labels = lang === 'id' ? ID_LABELS : t.nav

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className={`nav${scrolled ? ' sc' : ''}${open ? ' open' : ''}`}>
      <a className="brand" href="#home" onClick={closeMenu}>
        AFNAN<span>/DEV</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        {LINKS.map((href, index) => (
          <a key={href} href={href} onClick={closeMenu}>
            {labels[index]}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <div className="lang-sw" aria-label="Language">
          <button
            type="button"
            className={lang === 'id' ? 'on' : ''}
            onClick={() => onToggleLang('id')}
            aria-pressed={lang === 'id'}
          >
            ID
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'on' : ''}
            onClick={() => onToggleLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          className="theme-sw"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>

        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          {lang === 'id' ? 'Mulai Proyek' : 'Start a project'}
        </a>

        <button
          type="button"
          className="burger"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <i />
          <i />
        </button>
      </div>

      <div id="mobile-menu" className={`mmenu${open ? ' open' : ''}`}>
        {LINKS.map((href, index) => (
          <a key={href} href={href} onClick={closeMenu}>
            {labels[index]}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          {lang === 'id' ? 'Mulai Proyek' : 'Start a project'}
        </a>
      </div>
    </header>
  )
}
