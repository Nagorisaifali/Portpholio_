import { navLinks, profile } from '../data'
import { scrollToId } from '../hooks'
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './Icons'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-mark">SN</span>
          <div>
            <strong>{profile.name}</strong>
            <p className="muted">Software Developer · MERN · Python · AI</p>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {navLinks.map((l) => (
            <button key={l.id} onClick={() => scrollToId(l.id)}>
              {l.label}
            </button>
          ))}
        </nav>
        <div className="footer-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
          <a href={`tel:${profile.phoneRaw}`} aria-label="Phone"><PhoneIcon /></a>
        </div>
      </div>
      <p className="copyright">
        © {YEAR} {profile.name}.
      </p>
    </footer>
  )
}
