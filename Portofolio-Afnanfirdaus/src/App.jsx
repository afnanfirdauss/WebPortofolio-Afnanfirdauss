import { useCallback, useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import TechIcon from './components/TechIcon'
import Arrow from './components/Arrow'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import ProjectVisual from './components/ProjectVisual'
import GitHubLink from './components/GitHubLink'
import RotatingText from './components/RotatingText'
import ChatWidget from './components/ChatWidget'
import portrait from './assets/anang.jpeg'
import {
  certificates,
  CV_URL,
  EMAIL,
  projects,
  WHATSAPP_NUMBER,
} from './data'
import { stack } from './stack'
import {
  getLangFromUrl,
  getTheme,
  saveLang,
  saveTheme,
  setLangInUrl,
  translations,
} from './i18n'

function useSiteMotion(enabled, refreshKey) {
  useEffect(() => {
    if (!enabled) return undefined

    const root = document.documentElement

    const updateProgress = () => {
      const max = root.scrollHeight - window.innerHeight
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0
      root.style.setProperty('--scroll-progress', `${progress}%`)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    document.querySelectorAll('[data-reveal]').forEach((element) => {
      revealObserver.observe(element)
    })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      revealObserver.disconnect()
    }
  }, [enabled, refreshKey])
}

function App() {
  const [lang, setLang] = useState(getLangFromUrl)
  const [theme, setTheme] = useState(getTheme)
  const [ready, setReady] = useState(false)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [activeProject, setActiveProject] = useState(null)
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)

  const t = useMemo(() => translations[lang], [lang])
  const finishLoading = useCallback(() => setReady(true), [])

  useSiteMotion(ready, `${lang}-${filter}-${search}`)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    saveTheme(theme)
  }, [theme])

  useEffect(() => {
    const setMeta = (selector, value) => {
      const element = document.querySelector(selector)
      if (element) element.setAttribute('content', value)
    }

    document.documentElement.lang = lang
    document.title = t.meta.title
    setMeta('meta[name="description"]', t.meta.description)
    setMeta('meta[property="og:title"]', t.meta.title)
    setMeta('meta[property="og:description"]', t.meta.description)
    setMeta('meta[name="twitter:title"]', t.meta.title)
    setMeta('meta[name="twitter:description"]', t.meta.description)
  }, [lang, t])

  useEffect(() => {
    document.body.style.overflow = !ready || activeProject ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [ready, activeProject])

  useEffect(() => {
    if (!activeProject) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  const toggleTheme = () => {
    setTheme((value) => (value === 'dark' ? 'light' : 'dark'))
  }

  const toggleLang = () => {
    const next = lang === 'id' ? 'en' : 'id'
    setLang(next)
    saveLang(next)
    setLangInUrl(next)
  }

  const visibleProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return projects.filter((item) => {
      const matchFilter = filter === 'all' || item.category === filter
      if (!matchFilter || !query) return matchFilter
      return [item.name, item.type, item.description[lang], ...item.tech]
        .join(' ')
        .toLowerCase()
        .includes(query)
    })
  }, [filter, search, lang])

  const activeIndex = activeProject
    ? visibleProjects.findIndex((item) => item.number === activeProject.number)
    : -1

  const navigateProject = useCallback(
    (offset) => {
      if (activeIndex < 0) return
      const next = visibleProjects[activeIndex + offset]
      if (next) setActiveProject(next)
    },
    [activeIndex, visibleProjects],
  )

  const waGreeting =
    lang === 'id'
      ? 'Halo Afnan, saya ingin mendiskusikan sebuah proyek.'
      : 'Hi Afnan, I would like to discuss a project.'

  const submitForm = (event) => {
    event.preventDefault()
    const text = t.contact.form.template
      .replace('{name}', form.name.trim() || '-')
      .replace('{message}', form.message.trim() || '-')
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSent(true)
  }

  return (
    <>
      {!ready && <Preloader onFinish={finishLoading} labels={t.preloader} />}

      <div className={`site-shell${ready ? ' is-ready' : ''}`}>
        <div className="scroll-progress" aria-hidden="true" />
      <Navbar
        lang={lang}
        t={t}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleLang={toggleLang}
      />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-aura" aria-hidden="true" />

          <div className="hero-stage">
            <div className="hero-copy">
              <div className="hero-headline" data-reveal style={{ '--delay': '120ms' }}>
                <div className="eyebrow">
                  <span className="status-dot" />
                  {t.hero.available}
                </div>

                <h1>
                  {t.hero.h1a}
                  <br />
                  {t.hero.h1b} <em>{t.hero.h1em}</em>
                </h1>
              </div>

              <p className="hero-description" data-reveal style={{ '--delay': '240ms' }}>
                {t.hero.intro}
              </p>

              <RotatingText prefix={t.hero.rotatingPrefix} words={t.hero.rotatingWords} />

              <div className="hero-actions" data-reveal style={{ '--delay': '300ms' }}>
                <a className="button button-primary" href="#projects">
                  {t.hero.cta} <Arrow />
                </a>
                <a className="text-link" href="#contact">
                  {t.hero.talk} <Arrow />
                </a>
              </div>

              <div className="hero-stats" data-reveal style={{ '--delay': '360ms' }}>
                {t.hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>
                      {stat.value}
                      <span>{stat.suffix}</span>
                    </strong>
                    <small>{stat.label}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-portrait" data-reveal style={{ '--delay': '180ms' }}>
              <div className="portrait-frame">
                <img src={portrait} alt="Afnan Firdaus" />
              </div>
            </div>
          </div>

          <div className="hero-meta" data-reveal style={{ '--delay': '420ms' }}>
            <span>
              <i /> {t.hero.base}
            </span>
            <span>
              {t.hero.scroll} <i />
            </span>
          </div>
        </section>

        {/* TICKER */}
        <section className="ticker" aria-label="Skills ticker">
          <div className="ticker-track">
            {[...stack, ...stack].map((tech, index) => (
              <span key={`${tech}-${index}`}>
                <TechIcon tech={tech} size={18} />
                {tech} <b>✦</b>
              </span>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section-wrap section-pad" id="about">
          <div className="section-kicker" data-reveal>
            <span>01</span> / {t.about.kicker}
          </div>

          <div className="about-grid">
            <div data-reveal>
              <h2>
                {t.about.h2a}
                <br />
                <em>{t.about.h2em}</em>
              </h2>
              <div className="about-year">AF / 2026</div>
            </div>

            <div className="about-body" data-reveal style={{ '--delay': '120ms' }}>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <a className="underlined-link" href="#contact">
                {t.about.link} <Arrow />
              </a>
            </div>
          </div>

          <div className="stats-row">
            {t.about.stats.map((stat, index) => (
              <div key={stat.label} data-reveal style={{ '--delay': `${index * 90}ms` }}>
                <strong>
                  {stat.value}
                  <span>{stat.suffix}</span>
                </strong>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECT */}
        <section className="projects section-wrap section-pad" id="projects">
          <div className="section-heading" data-reveal>
            <div>
              <div className="section-kicker">
                <span>02</span> / {t.projects.kicker}
              </div>
              <h2>
                {t.projects.h2a} <em>{t.projects.h2em}</em>
              </h2>
            </div>
            <p>{t.projects.desc}</p>
          </div>

          <div className="project-tools" data-reveal>
            <div className="filter-row">
              {Object.entries(t.projects.filters).map(([key, label]) => (
                <button
                  className={`filter-btn${filter === key ? ' is-active' : ''}`}
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="project-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                placeholder={t.projects.search}
                aria-label={t.projects.search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>

          <div className="project-list">
            {visibleProjects.map((project, index) => (
              <article
                className="project-card"
                key={project.number}
                data-reveal
                style={{ '--delay': `${index * 90}ms` }}
              >
                <div className="project-meta">
                  <span>
                    {project.number} / {project.type}
                  </span>
                  <button
                    className="project-open"
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={t.projects.open}
                  >
                    <Arrow />
                  </button>
                </div>

                <ProjectVisual type={project.visual} image={project.image} alt={project.name} />

                <div className="project-info">
                  <div className="project-copy">
                    <h3>{project.name}</h3>
                    <p>{project.description[lang]}</p>
                  </div>
                  <div className="project-actions">
                    <button
                      className="detail-link"
                      type="button"
                      onClick={() => setActiveProject(project)}
                    >
                      {t.projects.detail} <Arrow />
                    </button>
                    <GitHubLink href={project.github} label={project.name} />
                  </div>
                </div>

                <div className="project-stack">
                  <span className="project-stack-label">{t.projects.stack}</span>
                  <div className="tech-chip-list" aria-label={t.projects.stack}>
                    {project.tech.map((tech) => (
                      <span key={tech}>
                        <TechIcon tech={tech} size={14} /> {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            {visibleProjects.length === 0 && (
              <p className="project-empty">{t.projects.empty}</p>
            )}
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills section-wrap section-pad" id="skills" data-reveal>
          <div className="section-kicker">
            <span>03</span> / {t.skills.kicker}
          </div>

          <div className="skills-grid">
            <div className="skills-panel">
              <div className="skill-lab" aria-label={t.skills.stack}>
                <span className="skill-lab-label">{t.skills.stack}</span>
                <div className="skill-logo-grid">
                  {stack.map((tech) => (
                    <div className="skill-logo-card" key={tech} title={tech}>
                      <TechIcon tech={tech} size={38} />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATE */}
        <section className="certificates section-wrap section-pad" id="certificates">
          <div className="section-heading" data-reveal>
            <div>
              <div className="section-kicker">
                <span>04</span> / {t.certificates.kicker}
              </div>
              <h2>
                {t.certificates.h2a} <em>{t.certificates.h2em}</em>
              </h2>
            </div>
            <p>{t.certificates.desc}</p>
          </div>

          <div className="certificate-list">
            {certificates.map((certificate, index) => (
              <article
                className="certificate-card"
                key={certificate.number}
                data-reveal
                style={{ '--delay': `${index * 90}ms` }}
              >
                <div className="certificate-top">
                  <span>{certificate.number}</span>
                  <span className="certificate-seal">✦</span>
                </div>
                <div className="certificate-body">
                  {certificate.image && (
                    <img
                      className="certificate-image"
                      src={certificate.image}
                      alt={certificate.title}
                      loading="lazy"
                    />
                  )}
                  <span className="certificate-tag">{certificate.tag}</span>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.issuer}</p>
                </div>
                <div className="certificate-bottom">
                  <span>{t.certificates.completion}</span>
                  <strong>{certificate.year}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="process section-wrap section-pad" id="process">
          <div className="section-heading" data-reveal>
            <div>
              <div className="section-kicker">
                <span>05</span> / {t.process.kicker}
              </div>
              <h2>
                {t.process.h2a} <em>{t.process.h2em}</em>
              </h2>
            </div>
            <p>{t.process.desc}</p>
          </div>

          <div className="process-list">
            {t.process.steps.map((step, index) => (
              <article
                className="process-step"
                key={step.title}
                data-reveal
                style={{ '--delay': `${index * 90}ms` }}
              >
                <span className="step-no">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="faq section-wrap section-pad" id="faq">
          <div className="section-heading" data-reveal>
            <div>
              <div className="section-kicker">
                <span>06</span> / {t.faq.kicker}
              </div>
              <h2>
                {t.faq.h2a} <em>{t.faq.h2em}</em>
              </h2>
            </div>
            <p>{t.faq.desc}</p>
          </div>

          <div className="faq-list" data-reveal>
            {t.faq.items.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-wrap" id="contact">
          <div className="contact-glow" aria-hidden="true" />

          <div className="section-kicker" data-reveal>
            <span>07</span> / {t.contact.kicker}
          </div>

          <p className="contact-overline" data-reveal>
            {t.contact.overline}
          </p>

          <h2 data-reveal style={{ '--delay': '80ms' }}>
            {t.contact.h2a}
            <br />
            <em>{t.contact.h2em}</em>
          </h2>

          <div className="hero-actions contact-actions" data-reveal style={{ '--delay': '160ms' }}>
            <a className="button button-primary" href={`mailto:${EMAIL}`}>
              {t.contact.email} <Arrow />
            </a>
            <a
              className="button button-outline"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waGreeting)}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.contact.whatsapp} <Arrow />
            </a>
            <a
              className="button button-outline"
              href={CV_URL}
              download="CV-Muhamad-Afnan-Firdaus.pdf"
            >
              {t.contact.downloadCv} <Arrow />
            </a>
          </div>

          <form className="contact-form" onSubmit={submitForm} data-reveal style={{ '--delay': '220ms' }}>
            <div className="form-head">
              <h3>{t.contact.form.title}</h3>
              <span>AF / CONTACT</span>
            </div>

            <div className="form-grid">
              <label className="field">
                <span>{t.contact.form.name}</span>
                <input
                  type="text"
                  value={form.name}
                  placeholder={t.contact.form.namePlaceholder}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                />
              </label>

            </div>

            <label className="field">
              <span>{t.contact.form.message}</span>
              <textarea
                value={form.message}
                placeholder={t.contact.form.messagePlaceholder}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
              />
            </label>

            <button className="button button-primary form-submit" type="submit">
              {t.contact.form.submit} <Arrow />
            </button>
            <p className="form-note">
              {sent ? `✓ ${t.contact.form.note}` : t.contact.form.note}
            </p>
          </form>

          <div className="contact-bottom">
            <span>{t.contact.bottom1}</span>
            <span>{t.contact.bottom2}</span>
          </div>
        </section>
      </main>

      <Footer t={t} />

      <ChatWidget t={t} phone={WHATSAPP_NUMBER} lang={lang} />

      {activeProject && (
        <ProjectModal
          project={activeProject}
          lang={lang}
          t={t}
          onClose={() => setActiveProject(null)}
          onPrev={() => navigateProject(-1)}
          onNext={() => navigateProject(1)}
          hasPrev={activeIndex > 0}
          hasNext={activeIndex >= 0 && activeIndex < visibleProjects.length - 1}
        />
      )}
      </div>
    </>
  )
}

export default App
