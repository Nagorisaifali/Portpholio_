import { useEffect, useMemo, useRef, useState } from 'react'
import { navLinks, profile, projects } from '../data'
import { useScrollProgress, scrollToId } from '../hooks'
import { accents } from '../theme'
import { downloadVCard, sharePortfolio } from '../utils'

export function ScrollProgress() {
  const p = useScrollProgress()
  return <div className="scroll-progress" style={{ transform: `scaleX(${p})` }} />
}

export function BackToTop() {
  const p = useScrollProgress()
  const show = p > 0.08
  const r = 20
  const c = 2 * Math.PI * r
  return (
    <button
      className={`back-to-top ${show ? 'show' : ''}`}
      onClick={() => scrollToId('home')}
      aria-label="Back to top"
      title="Back to top"
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={r} className="ring-bg" />
        <circle cx="24" cy="24" r={r} className="ring" strokeDasharray={c} strokeDashoffset={c * (1 - p)} />
      </svg>
      <span>↑</span>
    </button>
  )
}

export function Toast({ message }) {
  return (
    <div className={`toast ${message ? 'show' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  )
}

// Soft glow that follows the mouse (desktop only)
export function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />
}

// Ctrl/Cmd + K quick-jump menu
// Render it only while open, so it starts fresh each time.
export function CommandPalette({ onClose, onToggleTheme, onAccentChange, notify }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  const actions = useMemo(
    () => [
      ...navLinks.map((l) => ({ label: `Go to ${l.label}`, group: 'Navigate', run: () => scrollToId(l.id) })),
      ...projects.map((p) => ({ label: `Project: ${p.title}`, group: 'Projects', run: () => scrollToId('projects') })),
      { label: 'Download resume', group: 'Actions', run: () => window.open(profile.resume, '_blank') },
      { label: 'Toggle light / dark theme', group: 'Actions', run: onToggleTheme },
      ...accents.map((a) => ({ label: `Accent color: ${a.label}`, group: 'Appearance', run: () => onAccentChange(a.id) })),
      { label: 'Save contact card (vCard)', group: 'Actions', run: downloadVCard },
      { label: 'Share this portfolio', group: 'Actions', run: () => sharePortfolio(notify) },
      {
        label: 'Copy email address',
        group: 'Actions',
        run: () => navigator.clipboard?.writeText(profile.email).then(() => notify('Email copied to clipboard')),
      },
      { label: 'Open GitHub', group: 'Links', run: () => window.open(profile.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', group: 'Links', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { label: 'Send an email', group: 'Links', run: () => (window.location.href = `mailto:${profile.email}`) },
    ],
    [onToggleTheme, onAccentChange, notify],
  )

  const results = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))

  const run = (a) => {
    onClose()
    a.run()
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && results[index]) {
      run(results[index])
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Quick search" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIndex(0)
          }}
          onKeyDown={onKey}
          placeholder="Type a command or section…"
          aria-label="Search commands"
        />
        <ul>
          {results.map((a, i) => (
            <li key={a.label}>
              <button className={i === index ? 'active' : ''} onMouseEnter={() => setIndex(i)} onClick={() => run(a)}>
                <span>{a.label}</span>
                <small>{a.group}</small>
              </button>
            </li>
          ))}
          {!results.length && <li className="palette-empty">Nothing found</li>}
        </ul>
        <div className="palette-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>Enter</kbd> select</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
