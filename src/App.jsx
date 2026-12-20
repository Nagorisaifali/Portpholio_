import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Services from './components/Services'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { accents, getAccent } from './theme'
import { ScrollProgress, BackToTop, Toast, CursorGlow, CommandPalette } from './components/Extras'

function getInitialTheme() {
  const saved = localStorage.getItem('portfolio-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function getInitialAccent() {
  const saved = localStorage.getItem('portfolio-accent')
  return accents.some((a) => a.id === saved) ? saved : 'blue'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [accentId, setAccentId] = useState(getInitialAccent)
  const [toast, setToast] = useState('')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const toastTimer = useRef()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.accent = accentId
    localStorage.setItem('portfolio-accent', accentId)
  }, [accentId])

  const accent = getAccent(accentId)

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }, [])

  // Deep links: yoursite/#projects opens straight at that section, and the
  // address bar follows the section you scroll to.
  // Read the hash during the first render, before the navbar starts updating it
  const [initialHash] = useState(() => window.location.hash.slice(1))
  useEffect(() => {
    const id = initialHash
    if (!id) return
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' }), 300)
    return () => clearTimeout(t)
  }, [initialHash])

  // Ctrl/Cmd + K opens the quick-search menu
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <Loader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        accentId={accentId}
        onAccentChange={setAccentId}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <main>
        <Hero theme={theme} accent={accent} notify={notify} />
        <About notify={notify} />
        <Services />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact notify={notify} />
      </main>
      <Footer />
      <BackToTop />
      <Toast message={toast} />
      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={toggleTheme}
          onAccentChange={setAccentId}
          notify={notify}
        />
      )}
    </>
  )
}
