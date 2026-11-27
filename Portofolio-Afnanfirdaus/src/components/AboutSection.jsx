export default function AboutSection({ lang, t }) {
  const facts = lang === 'id'
    ? [
        ['FOKUS', 'Frontend & full-stack development'],
        ['LOKASI', 'Indonesia — remote worldwide'],
        ['SAAT INI', 'Menerima proyek & kolaborasi'],
      ]
    : [
        ['FOCUS', 'Frontend & full-stack development'],
        ['LOCATION', 'Indonesia — remote worldwide'],
        ['NOW', 'Open to projects & collaborations'],
      ]

  return (
    <section className="sec about" id="about">
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>01</span> / {t.about.kicker}
        </div>

        <div className="about-grid">
          <div className="about-heading" data-reveal>
            <h2>
              {t.about.h2a}
              <br />
              <em>{t.about.h2em}</em>
            </h2>
            <div className="about-year">AF / {new Date().getFullYear()}</div>
          </div>

          <div className="about-body" data-reveal>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <a className="underlined-link" href="#contact">
              {t.about.link} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="kfacts" data-reveal>
          <h3>{lang === 'id' ? 'FAKTA SINGKAT' : 'QUICK FACTS'}</h3>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="stats-row">
          {t.about.stats.map((stat, index) => (
            <div key={stat.label} data-reveal style={{ '--delay': `${index * 80}ms` }}>
              <b>
                {stat.value}
                <span>{stat.suffix}</span>
              </b>
              <small>{stat.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
