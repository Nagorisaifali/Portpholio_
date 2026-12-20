import { useEffect, useState } from 'react'
import { profile } from '../data'
import { useReveal } from '../hooks'
import { SectionTitle } from './About'
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon, WhatsappIcon, ContactCardIcon, ClockIcon } from './Icons'
import { downloadVCard } from '../utils'

// Current time in Noida (IST), refreshed every 30 seconds
function useIndiaTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(
      new Date(),
    )
  const [time, setTime] = useState(format)
  useEffect(() => {
    const t = setInterval(() => setTime(format()), 30000)
    return () => clearInterval(t)
  }, [])
  return time
}

const DRAFT_KEY = 'portfolio-contact-draft'
const empty = { name: '', email: '', subject: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please enter a valid email'
  if (form.message.trim().length < 10) errors.message = 'Message should be at least 10 characters'
  return errors
}

export default function Contact({ notify }) {
  const [ref, visible] = useReveal()
  const [form, setForm] = useState(() => {
    try {
      return { ...empty, ...JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') }
    } catch {
      return empty
    }
  })
  const [errors, setErrors] = useState({})
  const indiaTime = useIndiaTime()

  // Keep an unsent draft in the browser so it survives a refresh
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form))
  }, [form])

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const body = () => `Hi Saif,\n\n${form.message}\n\n— ${form.name} (${form.email})`

  const sendEmail = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const subject = form.subject.trim() || `Portfolio enquiry from ${form.name}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`
    notify('Opening your email app…')
    setForm(empty)
  }

  const sendWhatsapp = () => {
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = `${form.subject ? form.subject + '\n\n' : ''}${body()}`
    window.open(`https://wa.me/${profile.phoneRaw.replace('+', '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setForm(empty)
  }

  const cards = [
    { icon: <MailIcon />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <PhoneIcon />, label: 'Phone', value: profile.phone, href: `tel:${profile.phoneRaw}` },
    { icon: <LinkedinIcon />, label: 'LinkedIn', value: 'saif-ali-nagori', href: profile.linkedin },
    { icon: <GithubIcon />, label: 'GitHub', value: 'Nagorisaifali', href: profile.github },
    { icon: <PinIcon />, label: 'Location', value: profile.location },
    { icon: <ClockIcon />, label: 'My local time', value: `${indiaTime} IST (UTC+5:30)` },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle kicker="Say hello" title="Get In Touch" />
        <p className="center muted contact-intro">
          Have a role, a project or just a question? Send me a message, or save my contact details in one click.
        </p>

        <div ref={ref} className={`contact-grid reveal ${visible ? 'visible' : ''}`}>
          <div className="contact-cards">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="contact-icon">{c.icon}</span>
                  <span>
                    <span className="contact-label">{c.label}</span>
                    <span className="contact-value">{c.value}</span>
                  </span>
                </>
              )
              return c.href ? (
                <a
                  key={c.label}
                  className="contact-card"
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {inner}
                </a>
              ) : (
                <div key={c.label} className="contact-card">
                  {inner}
                </div>
              )
            })}
            <button type="button" className="btn btn-ghost vcard-btn" onClick={downloadVCard}>
              <ContactCardIcon /> Save my contact (vCard)
            </button>
          </div>

          <form className="contact-form" onSubmit={sendEmail} noValidate>
            <div className="field-row">
              <label className="field">
                <span>Your name</span>
                <input name="name" value={form.name} onChange={update} placeholder="John Doe" />
                {errors.name && <small className="error">{errors.name}</small>}
              </label>
              <label className="field">
                <span>Your email</span>
                <input name="email" type="email" value={form.email} onChange={update} placeholder="john@example.com" />
                {errors.email && <small className="error">{errors.email}</small>}
              </label>
            </div>
            <label className="field">
              <span>Subject</span>
              <input name="subject" value={form.subject} onChange={update} placeholder="Job opportunity / Project" />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={update}
                placeholder="Tell me a little about what you have in mind…"
                maxLength={1000}
              />
              <small className="char-count">{form.message.length}/1000</small>
              {errors.message && <small className="error">{errors.message}</small>}
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <MailIcon /> Send by email
              </button>
              <button type="button" className="btn btn-whatsapp" onClick={sendWhatsapp}>
                <WhatsappIcon /> Send on WhatsApp
              </button>
            </div>
            <p className="form-note">
              No server involved: this opens your own email app or WhatsApp with the message filled in. Your draft is
              saved in this browser until you send it.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
