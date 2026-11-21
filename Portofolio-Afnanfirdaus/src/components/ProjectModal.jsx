import { useEffect, useState } from 'react'
import ProjectVisual from './ProjectVisual'
import GitHubLink from './GitHubLink'
import TechIcon from './TechIcon'

export default function ProjectModal({
  project,
  lang,
  t,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  const info = project.detail[lang]
  const gallery = project.gallery ?? []
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (lightbox !== null) setLightbox(null)
        else onClose()
      }
      if (lightbox === null && event.key === 'ArrowLeft' && hasPrev) onPrev()
      if (lightbox === null && event.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightbox, onClose, onPrev, onNext, hasPrev, hasNext])

  return (
    <div
      className="project-modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} — ${t.projects.detail}`}
      >
        <div className="modal-head">
          <div>
            <span className="modal-eyebrow">
              {project.number} / {project.type}
            </span>
            <h3>{project.name}</h3>
          </div>
          <div className="modal-head-actions">
            <GitHubLink href={project.github} label={project.name} />
            <button
              className="modal-nav"
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label={t.projects.prev}
            >
              ←
            </button>
            <button
              className="modal-nav"
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              aria-label={t.projects.next}
            >
              →
            </button>
            <button
              className="modal-close"
              type="button"
              onClick={onClose}
              aria-label={t.projects.close}
            >
              ×
            </button>
          </div>
        </div>

        <div className="modal-grid">
          <div className="modal-art">
            <ProjectVisual type={project.visual} image={project.image} alt={project.name} />
          </div>

          <div className="modal-body">
            <p className="modal-lead">{project.description[lang]}</p>

            <div className="modal-facts">
              <div>
                <small>{t.projects.year}</small>
                <strong>{project.year}</strong>
              </div>
              <div>
                <small>{t.projects.role}</small>
                <strong>{project.role[lang]}</strong>
              </div>
            </div>

            <div className="modal-section">
              <h4>{t.projects.skills}</h4>
              <div className="tech-chip-list">
                {project.tech.map((tech) => (
                  <span key={tech}>
                    <TechIcon tech={tech} size={14} /> {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-section">
              <h4>{t.projects.highlights}</h4>
              <ul className="highlight-list">
                {project.highlights[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>{t.projects.gallery}</h4>
              <div className="modal-gallery">
                {gallery.map((item, index) => (
                  <button
                    className={`gallery-thumb gallery-art-${index}`}
                    key={item.en}
                    type="button"
                    onClick={() => setLightbox(index)}
                    aria-label={item[lang]}
                  >
                    {item.image && (
                      <img src={item.image} alt={item[lang]} loading="lazy" />
                    )}
                    <span>{item[lang]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-block">
              <h4>{t.projects.challenge}</h4>
              <p>{info.challenge}</p>
            </div>
            <div className="detail-block">
              <h4>{t.projects.solution}</h4>
              <p>{info.solution}</p>
            </div>
            <div className="detail-block">
              <h4>{t.projects.result}</h4>
              <p>{info.result}</p>
            </div>
          </div>
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={gallery[lightbox][lang]}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLightbox(null)
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={t.projects.close}
          >
            ×
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            type="button"
            onClick={() => setLightbox((i) => (i - 1 + gallery.length) % gallery.length)}
            aria-label={t.projects.prev}
          >
            ←
          </button>
          <div className={`lightbox-art gallery-art-${lightbox}`}>
            {gallery[lightbox].image && (
              <img src={gallery[lightbox].image} alt={gallery[lightbox][lang]} />
            )}
            <span>{gallery[lightbox][lang]}</span>
          </div>
          <button
            className="lightbox-nav lightbox-next"
            type="button"
            onClick={() => setLightbox((i) => (i + 1) % gallery.length)}
            aria-label={t.projects.next}
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
