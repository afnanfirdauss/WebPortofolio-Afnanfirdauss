import { useEffect, useState } from 'react'
import DotPortrait from './DotPortrait'
import { ArrowUpRight } from './Icons'

function RotatingText({ prefix, words }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!words?.length) return undefined
    const timer = setInterval(() => setIndex((value) => (value + 1) % words.length), 2400)
    return () => clearInterval(timer)
  }, [words])

  if (!words?.length) return null

  return (
    <p className="hero-rot" aria-live="polite">
      <span>{prefix}</span>
      <b key={words[index]}>{words[index]}</b>
      <span className="caret" aria-hidden="true" />
    </p>
  )
}

export default function HeroSection({ lang, t, theme, onContactClick }) {
  const stats = t.hero.stats

  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-side hero-left">
        <div className="eyebrow">
          <i aria-hidden="true" />
          {t.hero.available}
        </div>

        <h1 className="hero-title">
          <span className="line">Muhamad</span>
          <span className="line">Afnan</span>
          <span className="line outline">Firdaus</span>
        </h1>

        <p className="lead">{t.hero.intro}</p>

        <div className="hero-actions">
          <a className="cta" href="#projects">
            {t.hero.cta}
            <ArrowUpRight />
          </a>
          <button type="button" className="text-link" onClick={onContactClick}>
            {t.hero.talk}
            <ArrowUpRight />
          </button>
        </div>
      </div>

      <div className="hero-stage">
        <DotPortrait theme={theme} />
        <span className="hero-stage-code">AF / {new Date().getFullYear()}</span>
      </div>

      <div className="hero-side hero-right">
        <div className="tags">
          <span className="tag">React</span>
          <span className="tag">JavaScript</span>
          <span className="tag">Laravel</span>
          <span className="tag">Tailwind CSS</span>
        </div>

        <RotatingText prefix={t.hero.rotatingPrefix} words={t.hero.rotatingWords} />

        <div className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label}>
              <b>
                {stat.value}
                {stat.suffix}
              </b>
              <small>{stat.label}</small>
            </div>
          ))}
        </div>

        <p className="hero-base">
          <i aria-hidden="true" />
          {t.hero.base}
        </p>
      </div>

      <div className="hero-footnote">
        <span>{lang === 'id' ? 'BERDOMISILI DI INDONESIA' : 'BASED IN INDONESIA'}</span>
        <span>{t.hero.scroll}</span>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
