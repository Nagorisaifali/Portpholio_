import { useEffect, useState } from 'react'
import { skillGroups, coreConcepts, globeSkills } from '../data'
import { useReveal } from '../hooks'
import { SectionTitle } from './About'
import SkillGlobe from './SkillGlobe'

export default function Skills() {
  const [activeId, setActiveId] = useState('all')
  const [ref, visible] = useReveal()
  const [globeRadius, setGlobeRadius] = useState(() => (window.innerWidth < 640 ? 120 : 170))

  useEffect(() => {
    const onResize = () => setGlobeRadius(window.innerWidth < 640 ? 120 : 170)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const groups = activeId === 'all' ? skillGroups : skillGroups.filter((g) => g.id === activeId)

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle kicker="What I use" title="Skills & Technologies" />

        <div className="skills-top">
          <SkillGlobe words={globeSkills} radius={globeRadius} />
          <div className="skills-intro">
            <h3>A full-stack toolkit with an AI edge</h3>
            <p>
              I work across the whole stack: React interfaces, Node and Python APIs, SQL and NoSQL databases, and
              deployment with CI/CD. On top of that I build LLM and RAG features and automate data work with Python.
            </p>
            <p className="muted">Move your mouse over the globe to spin it.</p>
            <div className="concepts">
              {coreConcepts.map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="tabs" role="tablist">
          <button
            role="tab"
            aria-selected={activeId === 'all'}
            className={`tab ${activeId === 'all' ? 'active' : ''}`}
            onClick={() => setActiveId('all')}
          >
            All
          </button>
          {skillGroups.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={activeId === g.id}
              className={`tab ${activeId === g.id ? 'active' : ''}`}
              onClick={() => setActiveId(g.id)}
            >
              {g.title}
            </button>
          ))}
        </div>

        <div ref={ref} className={`skill-grid ${visible ? 'visible' : ''}`}>
          {groups.map((g, gi) => (
            <div key={g.id} className="skill-card" style={{ animationDelay: `${gi * 70}ms` }}>
              <div className="skill-card-head">
                <span className="skill-icon">{g.icon}</span>
                <h3>{g.title}</h3>
                <span className="count">{g.skills.length}</span>
              </div>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <div className="skill-row">
                      <span>{s.name}</span>
                      <span className="pct">{s.level}%</span>
                    </div>
                    <div className="bar">
                      <div className="fill" style={{ width: visible ? `${s.level}%` : 0 }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
