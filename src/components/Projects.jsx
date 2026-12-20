import { useEffect, useMemo, useState } from 'react'
import { projects, profile } from '../data'
import { useTilt } from '../hooks'
import { SectionTitle } from './About'
import { GithubIcon, ExternalIcon } from './Icons'
import GithubActivity from './GithubActivity'

const INITIAL_COUNT = 6
const categories = ['All', ...new Set(projects.map((p) => p.category))]
const countFor = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)

function StatusBadge({ status }) {
  const cls = status === 'In progress' ? 'progress' : status === 'Live' ? 'live' : 'done'
  return (
    <span className={`status-badge ${cls}`}>
      <span className="status-dot" />
      {status}
    </span>
  )
}

function ProjectCard({ project, onOpen }) {
  const tilt = useTilt(8)
  return (
    <article className={`project-card tilt-card ${project.status === 'In progress' ? 'is-current' : ''}`} {...tilt}>
      <button className="project-img" onClick={() => onOpen(project)} aria-label={`Open details for ${project.title}`}>
        <img src={project.image} alt={`3D illustration for ${project.title}`} loading="lazy" />
        <span className="project-cat">{project.category}</span>
        <StatusBadge status={project.status} />
        <span className="view-more">View details</span>
      </button>
      <div className="project-body">
        {project.org && <span className="project-org">@ {project.org}</span>}
        <h3>{project.title}</h3>
        <p>{project.short}</p>
        <div className="tags">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && <span className="tag more">+{project.tech.length - 4}</span>}
        </div>
        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              <GithubIcon /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              <ExternalIcon /> Live demo
            </a>
          )}
          {!project.github && !project.live && <span className="private-note">🔒 Private repo</span>}
          <button className="link-btn" onClick={() => onOpen(project)}>
            Details →
          </button>
        </div>
      </div>
      <div className="shine" />
    </article>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <img src={project.image} alt={`3D illustration for ${project.title}`} />
        <div className="modal-body">
          <div className="modal-badges">
            <span className="project-cat static">{project.category}</span>
            <StatusBadge status={project.status} />
            {project.year && <span className="year">{project.year}</span>}
          </div>
          <h3>{project.title}</h3>
          {project.org && <p className="project-org">@ {project.org}</p>}
          <p>{project.description}</p>
          <h4>Key features</h4>
          <ul className="feature-list">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h4>Built with</h4>
          <div className="tags">
            {project.tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          {project.note && <p className="modal-note">🔒 {project.note}</p>}
          <div className="modal-actions">
            {project.github && (
              <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">
                <GithubIcon /> View code on GitHub
              </a>
            )}
            {project.live && (
              <a className="btn btn-ghost" href={project.live} target="_blank" rel="noreferrer">
                <ExternalIcon /> Open live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(null)
  const [showAll, setShowAll] = useState(false)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects
      .filter((p) => {
        if (category !== 'All' && p.category !== category) return false
        if (!q) return true
        return (
          p.title.toLowerCase().includes(q) ||
          p.short.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => Number(b.featured) - Number(a.featured))
  }, [category, query])

  // When filtering or searching, show every match
  const filtering = category !== 'All' || query.trim() !== ''
  const visible = showAll || filtering ? list : list.slice(0, INITIAL_COUNT)

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle kicker="What I've built" title="Projects" />
        <p className="center muted section-sub">
          {projects.length} projects, from an AI knowledge platform I'm building at iCISA to full-stack MERN apps and
          machine-learning models.
        </p>

        <div className="project-toolbar">
          <div className="tabs">
            {categories.map((c) => (
              <button key={c} className={`tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
                {c} <span className="tab-count">{countFor(c)}</span>
              </button>
            ))}
          </div>
          <input
            className="search"
            type="search"
            placeholder="Search by name or tech, e.g. React"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects"
          />
        </div>

        {list.length ? (
          <div className="project-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setOpen} />
            ))}
          </div>
        ) : (
          <p className="empty">No projects match “{query}”.</p>
        )}

        {!filtering && list.length > INITIAL_COUNT && (
          <div className="show-more">
            <button className="btn btn-ghost" onClick={() => setShowAll((s) => !s)}>
              {showAll ? 'Show fewer projects ↑' : `Show all ${list.length} projects ↓`}
            </button>
          </div>
        )}

        <GithubActivity />

        <div className="more-projects">
          <p>Want to see all of my code?</p>
          <a className="btn btn-primary" href={profile.github} target="_blank" rel="noreferrer">
            <GithubIcon /> Visit my GitHub profile
          </a>
        </div>
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
