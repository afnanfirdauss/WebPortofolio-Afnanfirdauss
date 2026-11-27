import { useEffect } from 'react'
import { CloseIcon, ExternalIcon, GithubIcon } from './Icons'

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
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  if (!project) return null

  const detail = lang === 'id' ? project.detail?.id : project.detail?.en
  const highlights = lang === 'id' ? project.highlights?.id : project.highlights?.en
  const description = lang === 'id' ? project.description?.id : project.description?.en
  const role = lang === 'id' ? project.role?.id : project.role?.en

  return (
    <div className="md" onClick={onClose} role="presentation">
      <div className="md-bg" aria-hidden="true" />
      <article className="md-p" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="md-x" onClick={onClose} aria-label={t.projects.close}>
          <CloseIcon />
        </button>

        <div className="md-c">
          <div className="md-meta">
            <span>{project.number} / {project.type}</span>
            <span>{project.year}</span>
          </div>

          <h2>{project.name}</h2>
          <p className="md-lead">{description}</p>

          <div className="md-sub">
            <span>
              <b>{t.projects.role}</b> {role}
            </span>
            <span>
              <b>{t.projects.year}</b> {project.year}
            </span>
            <span className="md-bundle">
              <b>{t.projects.stack}</b>
              <span>{project.tech.join(' · ')}</span>
            </span>
          </div>

          <div className="pd-cover-wrap">
            <img className="pd-cover" src={project.image} alt={project.name} />
          </div>

          {detail && (
            <div className="md-detail">
              <div>
                <span>{t.projects.challenge}</span>
                <p>{detail.challenge}</p>
              </div>
              <div>
                <span>{t.projects.solution}</span>
                <p>{detail.solution}</p>
              </div>
              <div>
                <span>{t.projects.result}</span>
                <p>{detail.result}</p>
              </div>
            </div>
          )}

          {highlights?.length > 0 && (
            <div className="md-block">
              <h3>{t.projects.highlights}</h3>
              <ul className="md-highlights">
                {highlights.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {project.gallery?.length > 0 && (
            <div className="md-block">
              <h3>{t.projects.gallery}</h3>
              <div className="pd-shots">
                {project.gallery.map((shot, index) => (
                  <figure key={index}>
                    <img src={shot.image} alt={lang === 'id' ? shot.id : shot.en} loading="lazy" />
                    <figcaption>{lang === 'id' ? shot.id : shot.en}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="md-foot">
            {project.github && (
              <a className="btn-w" href={project.github} target="_blank" rel="noreferrer">
                <GithubIcon /> {lang === 'id' ? 'Lihat Repositori' : 'View repository'}
                <ExternalIcon />
              </a>
            )}
            <button type="button" className="btn-o" onClick={onClose}>
              {t.projects.close}
            </button>
          </div>

          <div className="md-nav">
            <button type="button" onClick={onPrev} disabled={!hasPrev}>
              ← {t.projects.prev}
            </button>
            <button type="button" onClick={onNext} disabled={!hasNext}>
              {t.projects.next} →
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
