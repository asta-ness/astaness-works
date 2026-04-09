import { useState, useEffect } from 'react'
import { useLang } from '../i18n/index.js'

const HERO_BG = 'https://astaness.works/wp-content/uploads/2021/08/web-dev-14.png'

const PROJECTS = [
  {
    name: 'Grillproff',
    url: 'https://grillproff.no',
    display: 'grillproff.no',
    img: 'https://astaness.works/wp-content/uploads/2026/01/grillproff-480x330.png',
  },
  {
    name: 'Beauty Factory',
    url: 'https://beautyfactory.no',
    display: 'beautyfactory.no',
    img: 'https://astaness.works/wp-content/uploads/2023/01/beautyfactory-480x331.png',
  },
  {
    name: 'Ryddmarka',
    url: 'https://ryddmarka.org',
    display: 'ryddmarka.org',
    img: 'https://astaness.works/wp-content/uploads/2023/01/ryddmarka-480x330.png',
  },
  {
    name: 'Fargerikeliv',
    url: 'https://fargerikeliv.no',
    display: 'fargerikeliv.no',
    img: 'https://astaness.works/wp-content/uploads/2023/03/fargerikeliv-480x330.png',
  },
]

export default function Home() {
  const { t } = useLang()
  const h = t.home

  useEffect(() => {
    document.title = 'Nettsider – Asta Ness'
  }, [])

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'success' | 'error'
  const [sending, setSending] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    // Send to Formspree (replace with actual form endpoint if desired)
    try {
      const res = await fetch('https://formspree.io/f/astaviz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      {/* HERO */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      >
        <div className="hero-content container">
          <p className="hero-subhead">{h.heroSubhead}</p>
          <p className="hero-body">{h.heroBody}</p>
          <a href="#kontakt" className="btn btn-primary">{h.heroCta}</a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="tjenester" className="section services-section">
        <div className="container">
          <h2 className="section-title">{h.servicesTitle}</h2>

          <div className="services-grid">
            {/* Website */}
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <h3>{h.websiteTitle}</h3>
              <ul>
                {h.websiteItems.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            {/* Administration */}
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
              </div>
              <h3>{h.adminTitle}</h3>
              <ul>
                {h.adminItems.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            {/* Online Store */}
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6" />
                </svg>
              </div>
              <h3>{h.shopTitle}</h3>
              <ul>
                {h.shopItems.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="section portfolio-section">
        <div className="container">
          <h2 className="section-title">{h.portfolioTitle}</h2>
          <h3 className="section-subtitle">{h.portfolioSubtitle}</h3>

          <div className="portfolio-grid">
            {PROJECTS.map(project => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card"
              >
                <img
                  src={project.img}
                  alt={project.name}
                  className="portfolio-img"
                  loading="lazy"
                  width="480"
                  height="330"
                />
                <div className="portfolio-card-footer">
                  <span className="portfolio-name">{project.display}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="section contact-section">
        <div className="container contact-container">
          <h2 className="contact-title">{h.contactTitle}</h2>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label htmlFor="contact-name">{h.contactName}</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                autoComplete="name"
              />
            </div>

            <div className="form-row">
              <label htmlFor="contact-email">{h.contactEmail}</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-row">
              <label htmlFor="contact-message">{h.contactMessage}</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {status === 'success' && (
              <p className="form-feedback success">{h.contactSuccess}</p>
            )}
            {status === 'error' && (
              <p className="form-feedback error">{h.contactError}</p>
            )}

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? '...' : h.contactSubmit}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
