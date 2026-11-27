import { useEffect, useState } from 'react'
import { certificates } from '../data'
import { ArrowUpRight, CloseIcon } from './Icons'

export default function CertificatesSection({ lang, t }) {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <section className="sec certificates" id="certificates">
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>05</span> / {t.certificates.kicker}
        </div>

        <div className="section-heading" data-reveal>
          <h2>
            {t.certificates.h2a} <em>{t.certificates.h2em}</em>
          </h2>
          <p>{t.certificates.desc}</p>
        </div>

        <div className="cert-grid">
          {certificates.map((certificate, index) => (
            <button
              type="button"
              className="cert-card"
              key={certificate.number}
              data-reveal
              style={{ '--delay': `${index * 80}ms` }}
              onClick={() => setSelected(certificate)}
            >
              <span className="ci">
                <span className="ci-kind">{certificate.tag}</span>
                <img src={certificate.image} alt={certificate.title} loading="lazy" />
              </span>
              <span className="cb">
                <span className="iss">{certificate.issuer}</span>
                <h4>{certificate.title}</h4>
                <span className="cert-foot">
                  <span>{t.certificates.completion}</span>
                  <b>{certificate.year}</b>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)} role="presentation">
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-head">
              <div>
                <span className="eyebrow">{selected.issuer}</span>
                <h3>{selected.title}</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">
                <CloseIcon />
              </button>
            </div>
            <img src={selected.image} alt={selected.title} />
            <div className="lightbox-foot">
              <span>{selected.year}</span>
              <a href={selected.image} target="_blank" rel="noreferrer">
                {lang === 'id' ? 'Buka gambar' : 'Open image'} <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
