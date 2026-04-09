import { useEffect } from 'react'
import { useLang } from '../i18n/index.js'

export default function Prices() {
  const { t } = useLang()
  const p = t.prices

  useEffect(() => {
    document.title = `${p.title} – Asta Ness`
  }, [p.title])

  return (
    <section className="section prices-section">
      <div className="container">
        <h1 className="page-title">{p.title}</h1>

        <div className="prices-grid">
          {/* Website */}
          <div className="price-card">
            <div className="price-card-header">
              <div className="price-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <h2>{p.websiteTitle}</h2>
              <div className="price-tag">{p.websitePrice}</div>
            </div>
            <ul className="price-features">
              {p.websiteItems.map((item, i) => (
                <li key={i}>
                  <span className="check-icon" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="/#kontakt" className="btn btn-primary price-cta">{t.nav.contact}</a>
          </div>

          {/* Online Store */}
          <div className="price-card featured">
            <div className="price-card-header">
              <div className="price-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6" />
                </svg>
              </div>
              <h2>{p.shopTitle}</h2>
              <div className="price-tag">{p.shopPrice}</div>
            </div>
            <ul className="price-features">
              {p.shopItems.map((item, i) => (
                <li key={i}>
                  <span className="check-icon" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="/#kontakt" className="btn btn-primary price-cta">{t.nav.contact}</a>
          </div>

          {/* Other services */}
          <div className="price-card">
            <div className="price-card-header">
              <div className="price-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14" />
                </svg>
              </div>
              <h2>{p.otherTitle}</h2>
              <div className="price-tag">{p.otherPrice}</div>
            </div>
            <ul className="price-features">
              {p.otherItems.map((item, i) => (
                <li key={i}>
                  <span className="check-icon" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="/#kontakt" className="btn btn-primary price-cta">{t.nav.contact}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
