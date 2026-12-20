import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data'
import { useActiveSection, scrollToId } from '../hooks'
import { accents } from '../theme'

const ids = navLinks.map((l) => l.id)

export default function Navbar({ theme, onToggleTheme, accentId, onAccentChange, onOpenPalette }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)

  // Close the color picker on outside click or Escape
  useEffect(() => {
    if (!pickerOpen) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.accent-picker')) setPickerOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [pickerOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Keep the address bar in sync with the section in view (shareable links)
  useEffect(() => {
    const url = active === 'home' ? window.location.pathname : `#${active}`
    window.history.replaceState(null, '', url)
  }, [active])

  const go = (id) => {
    scrollToId(id)
    setOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <button className="logo" onClick={() => go('home')} aria-label="Back to top">
          <span className="logo-mark">SN</span>
          <span className="logo-text">Saif <span className="accent">Ali</span></span>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${active === link.id ? 'active' : ''}`}
              onClick={() => go(link.id)}
            >
              {link.label}
            </button>
          ))}
          <a className="btn btn-primary nav-cv" href={profile.resume} download>
            Resume ↓
          </a>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn kbd-btn" onClick={onOpenPalette} title="Quick search (Ctrl + K)">
            <span>⌘K</span>
          </button>
          <div className="accent-picker">
            <button
              className="icon-btn"
              onClick={() => setPickerOpen((o) => !o)}
              title="Change accent color"
              aria-label="Change accent color"
              aria-expanded={pickerOpen}
            >
              <span className="swatch-current" />
            </button>
            {pickerOpen && (
              <div className="picker-pop" role="menu">
                <p>Accent color</p>
                <div className="swatches">
                  {accents.map((a) => (
                    <button
                      key={a.id}
                      role="menuitemradio"
                      aria-checked={accentId === a.id}
                      className={`swatch ${accentId === a.id ? 'active' : ''}`}
                      style={{ '--sw': a.swatch }}
                      onClick={() => {
                        onAccentChange(a.id)
                        setPickerOpen(false)
                      }}
                    >
                      <span />
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            className={`icon-btn burger ${open ? 'open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
