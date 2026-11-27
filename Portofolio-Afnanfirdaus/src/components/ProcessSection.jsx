export default function ProcessSection({ t }) {
  return (
    <section className="sec process" id="process">
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>06</span> / {t.process.kicker}
        </div>

        <div className="section-heading" data-reveal>
          <h2>
            {t.process.h2a} <em>{t.process.h2em}</em>
          </h2>
          <p>{t.process.desc}</p>
        </div>

        <div className="process-list">
          {t.process.steps.map((step, index) => (
            <article
              className="process-step"
              key={step.title}
              data-reveal
              style={{ '--delay': `${index * 80}ms` }}
            >
              <span className="step-no">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
