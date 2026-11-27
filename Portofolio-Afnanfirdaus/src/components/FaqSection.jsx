export default function FaqSection({ t }) {
  return (
    <section className="sec faq" id="faq">
      <div className="sec-wrap faq-wrap">
        <div>
          <div className="section-kicker" data-reveal>
            <span>07</span> / {t.faq.kicker}
          </div>
          <div className="section-heading" data-reveal>
            <h2>
              {t.faq.h2a} <em>{t.faq.h2em}</em>
            </h2>
            <p>{t.faq.desc}</p>
          </div>
        </div>

        <div className="faq-list" data-reveal>
          {t.faq.items.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
