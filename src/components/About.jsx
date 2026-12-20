import { profile, stats } from '../data'
import { useCountUp, useReveal, useTilt } from '../hooks'
import { MailIcon, PhoneIcon, PinIcon, CopyIcon } from './Icons'

function Stat({ value, suffix, label, start }) {
  const n = useCountUp(value, start)
  return (
    <div className="stat">
      <span className="stat-value">
        {n}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function About({ notify }) {
  const [ref, visible] = useReveal()
  const tilt = useTilt(14)

  const copy = (text, what) => {
    navigator.clipboard?.writeText(text).then(
      () => notify(`${what} copied to clipboard`),
      () => notify(`Could not copy ${what.toLowerCase()}`),
    )
  }

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle kicker="Who I am" title="About Me" />

        <div ref={ref} className={`about-grid reveal ${visible ? 'visible' : ''}`}>
          <div className="about-visual">
            <div className="tilt-card avatar-card" {...tilt}>
              <img src={profile.avatar} alt="3D illustration of a developer workstation" />
              <div className="shine" />
              <div className="avatar-badge">
                <strong>{profile.name}</strong>
                <span>Software Developer</span>
              </div>
            </div>
          </div>

          <div className="about-text">
            <p className="lead">{profile.summary}</p>
            <p>
              Right now I work as a <strong>Young Professional (Software Developer)</strong> at{' '}
              <strong>iCISA, Noida</strong>, building an AI-powered Knowledge Repository for audit knowledge. I also
              work with <strong>Mercor</strong> as a Python Data Annotation Specialist, helping train and evaluate AI
              models. Before that I spent over a year at <strong>Zaalima Development</strong> shipping MERN
              applications with CI/CD and LLM/RAG features.
            </p>

            <div className="info-list">
              <div className="info-item">
                <MailIcon />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button className="copy-btn" onClick={() => copy(profile.email, 'Email')} title="Copy email">
                  <CopyIcon />
                </button>
              </div>
              <div className="info-item">
                <PhoneIcon />
                <a href={`tel:${profile.phoneRaw}`}>{profile.phone}</a>
                <button className="copy-btn" onClick={() => copy(profile.phone, 'Phone number')} title="Copy phone">
                  <CopyIcon />
                </button>
              </div>
              <div className="info-item">
                <PinIcon />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="stats">
              {stats.map((s) => (
                <Stat key={s.label} {...s} start={visible} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionTitle({ kicker, title }) {
  return (
    <div className="section-title">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      <span className="title-line" />
    </div>
  )
}
