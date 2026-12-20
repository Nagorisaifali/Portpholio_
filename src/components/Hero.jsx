import { lazy, Suspense } from 'react'
import { profile } from '../data'
import { useTypewriter, scrollToId } from '../hooks'
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, ShareIcon } from './Icons'
import { sharePortfolio } from '../utils'

const Scene3D = lazy(() => import('./Scene3D'))

export default function Hero({ theme, accent, notify }) {
  const role = useTypewriter(profile.roles)

  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="grid-lines" />
      </div>

      <div className="container hero-inner">
        <div className="hero-text">
          <span className="badge">
            <span className="pulse" /> Software Developer @ iCISA · Open to opportunities
          </span>
          <h1>
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <h2 className="hero-role">
            <span className="role-prefix">&gt;</span> {role}
            <span className="caret">|</span>
          </h2>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollToId('projects')}>
              View my work →
            </button>
            <a className="btn btn-ghost" href={profile.resume} download>
              Download CV
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title={profile.email}>
              <MailIcon />
            </a>
            <a href={`tel:${profile.phoneRaw}`} aria-label="Phone" title={profile.phone}>
              <PhoneIcon />
            </a>
            <button onClick={() => sharePortfolio(notify)} aria-label="Share this portfolio" title="Share this portfolio">
              <ShareIcon />
            </button>
          </div>
        </div>

        <div className="hero-3d" role="img" aria-label={`3D card with a photo of ${profile.name}`}>
          <Suspense fallback={<img className="photo-fallback" src="/images/saif-photo.jpg" alt="" />}>
            <Scene3D dark={theme === 'dark'} accent={accent} />
          </Suspense>
          <div className="floating-chip chip-1">React.js</div>
          <div className="floating-chip chip-2">Python</div>
          <div className="floating-chip chip-3">LLM / RAG</div>
          <div className="floating-chip chip-4">Node.js</div>
          <div className="name-tag">
            <strong>{profile.name}</strong>
            <span>Software Developer · iCISA, Noida</span>
          </div>
          <p className="drag-hint">Drag or move your mouse to tilt</p>
        </div>
      </div>

      <button className="scroll-down" onClick={() => scrollToId('about')} aria-label="Scroll to About">
        <span className="mouse"><span className="wheel" /></span>
      </button>
    </section>
  )
}
