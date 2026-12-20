import { useReveal } from '../hooks'
import { SectionTitle } from './About'

const services = [
  {
    icon: '◧',
    title: 'Full-Stack Web Apps',
    text: 'Responsive React interfaces backed by Node.js / Express or Python APIs, with secure JWT login and MongoDB or SQL databases.',
    points: ['React.js · Tailwind', 'Node.js · Express', 'MongoDB · PostgreSQL'],
  },
  {
    icon: '✦',
    title: 'AI & LLM Integration',
    text: 'Chatbots, semantic document search, summaries and question answering built with LLMs and RAG, grounded in your own data.',
    points: ['LLM · RAG', 'Vector search', 'Prompt engineering'],
  },
  {
    icon: '⚙',
    title: 'APIs & Backend',
    text: 'Clean REST APIs with Flask, FastAPI or Express, MVC structure, authentication and deployment through CI/CD pipelines.',
    points: ['Flask · FastAPI', 'REST · JWT', 'CI/CD · AWS · Render'],
  },
  {
    icon: '◎',
    title: 'Data & Automation',
    text: 'Python scripts and workflows that clean, validate and analyze data, plus no-code automation for repetitive tasks.',
    points: ['Python · Pandas', 'Data annotation & QA', 'n8n · Zapier'],
  },
]

export default function Services() {
  const [ref, visible] = useReveal()
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <SectionTitle kicker="What I do" title="Services & Strengths" />
        <div ref={ref} className={`service-grid ${visible ? 'visible' : ''}`}>
          {services.map((s, i) => (
            <article key={s.title} className="service-card" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
