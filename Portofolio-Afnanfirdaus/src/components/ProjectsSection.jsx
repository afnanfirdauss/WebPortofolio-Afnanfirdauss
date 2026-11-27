import { projects } from '../data'
import { ArrowUpRight, GithubIcon } from './Icons'

export default function ProjectsSection({
  lang,
  t,
  filter,
  onFilter,
  search,
  onSearch,
  onSelectProject,
}) {
  const isId = lang === 'id'
  const query = search.trim().toLowerCase()
  const visible = projects.filter((project) => {
    const matchesFilter = filter === 'all' || project.category === filter
    if (!matchesFilter) return false
    if (!query) return true

    return [
      project.name,
      project.type,
      project.description[lang],
      ...project.tech,
    ]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })

  const filters = [
    { id: 'all', label: t.projects.filters.all },
    { id: 'web', label: t.projects.filters.web },
    { id: 'landing', label: t.projects.filters.landing },
    { id: 'system', label: t.projects.filters.system },
  ]

  return (
    <section className="sec projects" id="projects">
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>03</span> / {t.projects.kicker}
        </div>

        <div className="section-heading" data-reveal>
          <h2>
            {t.projects.h2a} <em>{t.projects.h2em}</em>
          </h2>
          <p>{t.projects.desc}</p>
        </div>

        <div className="project-tools" data-reveal>
          <div className="flt" aria-label={isId ? 'Filter proyek' : 'Filter projects'}>
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => onFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <label className="srch">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={search}
              placeholder={t.projects.search}
              aria-label={t.projects.search}
              onChange={(event) => onSearch(event.target.value)}
            />
          </label>
        </div>

        <p className="flt-count" aria-live="polite">
          {visible.length} {isId ? 'proyek ditampilkan' : 'projects shown'}
        </p>

        <div className="project-grid">
          {visible.map((project, index) => (
            <article
              className="project-card"
              key={project.number}
              data-reveal
              data-cur={isId ? 'Lihat' : 'View'}
              style={{ '--delay': `${index * 80}ms` }}
            >
              <button
                type="button"
                className="pc-image"
                onClick={() => onSelectProject(project)}
                aria-label={`${t.projects.open}: ${project.name}`}
              >
                <img src={project.image} alt={project.name} loading="lazy" />
                <span className="pc-number">{project.number}</span>
                <span className="pc-open">
                  {isId ? 'Lihat Detail' : 'View detail'} <ArrowUpRight />
                </span>
              </button>

              <div className="pc-body">
                <div className="pc-meta">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>

                <h3>
                  <button type="button" onClick={() => onSelectProject(project)}>
                    {project.name}
                  </button>
                </h3>
                <p>{project.description[lang]}</p>

                <ul className="chips">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="pc-foot">
                <button type="button" className="go" onClick={() => onSelectProject(project)}>
                  {t.projects.detail} <ArrowUpRight />
                </button>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub ${project.name}`}
                  >
                    <GithubIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && <p className="project-empty">{t.projects.empty}</p>}
      </div>
    </section>
  )
}
