import { useCallback, useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Ticker from './components/Ticker'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import CertificatesSection from './components/CertificatesSection'
import ProcessSection from './components/ProcessSection'
import FaqSection from './components/FaqSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import ChatWidget from './components/ChatWidget'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import { projects } from './data'
import {
  getLangFromUrl,
  getTheme,
  saveLang,
  saveTheme,
  setLangInUrl,
  translations,
} from './i18n'

function useSiteMotion(refreshKey) {
  useEffect(() => {
    const root = document.documentElement

    const updateProgress = () => {
      const max = root.scrollHeight - window.innerHeight
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0
      root.style.setProperty('--scroll-progress', `${progress}%`)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
    )

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      observer.disconnect()
    }
  }, [refreshKey])
}

export default function App() {
  const [lang, setLang] = useState(getLangFromUrl)
  const [theme, setTheme] = useState(getTheme)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [activeProject, setActiveProject] = useState(null)

  const t = translations[lang]
  useSiteMotion(`${lang}-${filter}-${search}`)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#000000' : '#ffffff',
    )
    saveTheme(theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    const setMeta = (selector, value) => {
      const element = document.querySelector(selector)
      if (element) element.setAttribute('content', value)
    }
    setMeta('meta[name="description"]', t.meta.description)
    setMeta('meta[property="og:title"]', t.meta.title)
    setMeta('meta[property="og:description"]', t.meta.description)
  }, [lang, t])

  const changeLang = useCallback((next) => {
    setLang(next)
    saveLang(next)
    setLangInUrl(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((value) => (value === 'dark' ? 'light' : 'dark'))
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const visibleProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return projects.filter((project) => {
      if (filter !== 'all' && project.category !== filter) return false
      if (!query) return true
      return [project.name, project.type, project.description[lang], ...project.tech]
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
      const next = visibleProjects[activeIndex + offset]
      if (next) setActiveProject(next)
    },
    [activeIndex, visibleProjects],
  )

  return (
    <div className="site-shell">
      <Preloader label={t.preloader.loading} />
      <div className="scroll-progress" aria-hidden="true" />
      <Cursor />

      <Navbar
        lang={lang}
        theme={theme}
        t={t}
        onToggleLang={changeLang}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection
          lang={lang}
          t={t}
          theme={theme}
          onContactClick={scrollToContact}
        />
        <Ticker t={t} />
        <AboutSection lang={lang} t={t} />
        <ServicesSection lang={lang} />
        <ProjectsSection
          lang={lang}
          t={t}
          filter={filter}
          onFilter={setFilter}
          search={search}
          onSearch={setSearch}
          onSelectProject={setActiveProject}
        />
        <SkillsSection lang={lang} t={t} />
        <CertificatesSection lang={lang} t={t} />
        <ProcessSection t={t} />
        <FaqSection t={t} />
        <ContactSection lang={lang} t={t} />
      </main>

      <Footer lang={lang} />
      <ChatWidget lang={lang} />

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
  )
}
