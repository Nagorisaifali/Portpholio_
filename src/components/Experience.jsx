import { useState } from 'react'
import { experience } from '../data'
import { useReveal } from '../hooks'
import { SectionTitle } from './About'

function Job({ job, index }) {
  const [ref, visible] = useReveal()
  const [expanded, setExpanded] = useState(index === 0)
  const shown = expanded ? job.points : job.points.slice(0, 2)

  return (
    <div ref={ref} className={`timeline-item ${index % 2 ? 'right' : 'left'} reveal ${visible ? 'visible' : ''}`}>
      <span className={`timeline-dot ${job.current ? 'current' : ''}`} />
      <article className="job-card">
        <div className="job-head">
          <div className="job-logo">{job.short.slice(0, 2).toUpperCase()}</div>
          <div>
            <h3>{job.role}</h3>
            <p className="company">
              {job.company} <span className="muted">· {job.location}</span>
            </p>
          </div>
        </div>
        <div className="job-meta">
          <span className="period">{job.period}</span>
          {job.current && <span className="live-tag">● Current</span>}
        </div>
        {job.summary && <p className="job-summary">{job.summary}</p>}
        <ul className="job-points">
          {shown.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        {job.points.length > 2 && (
          <button className="link-btn" onClick={() => setExpanded((e) => !e)}>
            {expanded ? 'Show less ↑' : `Show ${job.points.length - 2} more ↓`}
          </button>
        )}
        <div className="tags">
          {job.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionTitle kicker="Where I've worked" title="Work Experience" />
        <div className="timeline">
          {experience.map((job, i) => (
            <Job key={job.company} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
