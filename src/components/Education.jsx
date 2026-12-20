import { useState } from 'react'
import { education, achievements } from '../data'
import { useReveal } from '../hooks'
import { SectionTitle } from './About'

function EduCard({ item, index }) {
  const [ref, visible] = useReveal()
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      ref={ref}
      className={`edu-card reveal ${visible ? 'visible' : ''} ${flipped ? 'flipped' : ''}`}
      style={{ transitionDelay: `${index * 90}ms` }}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setFlipped((f) => !f)}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${item.degree}, ${item.school}. Score ${item.score}`}
    >
      <div className="flip">
        <div className="flip-front">
          <span className="edu-icon">{item.icon}</span>
          <h3>{item.degree}</h3>
          <p>{item.school}</p>
          <span className="period">{item.period}</span>
        </div>
        <div className="flip-back">
          <span className="score-label">Score</span>
          <span className="score">{item.score}</span>
          <p>{item.school}</p>
        </div>
      </div>
    </div>
  )
}

export default function Education() {
  const [ref, visible] = useReveal()
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionTitle kicker="Where I studied" title="Education" />
        <p className="center muted hint">Hover a card (or tap it) to flip it and see the score.</p>
        <div className="edu-grid">
          {education.map((item, i) => (
            <EduCard key={item.degree} item={item} index={i} />
          ))}
        </div>

        <h3 className="sub-heading">Certifications & Achievements</h3>
        <div ref={ref} className={`achieve-grid reveal ${visible ? 'visible' : ''}`}>
          {achievements.map((a) => (
            <div key={a.title} className="achieve-card">
              <span className="achieve-icon">{a.icon}</span>
              <div>
                <h4>{a.title}</h4>
                <span className="org">{a.org}</span>
                <p>{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
