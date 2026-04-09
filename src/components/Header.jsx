import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLang, translations } from '../i18n/index.js'

const LOGO = 'https://astaness.works/wp-content/uploads/2021/08/Asta_ness_be_fono_tik_vardas150.png'

const LINKEDIN = 'https://www.linkedin.com/in/asta-vizgirdiene/'

const langSlugs = {
  no: { prices: '/priser', wp: '/wordpress-fordeler' },
  en: { prices: '/prices', wp: '/wordpress-benefits' },
  lt: { prices: '/kainos', wp: '/wordpress-pranasumai' },
}

export default function Header() {
  const { t, lang, setLang } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  function handleLangSwitch(l) {
    setLang(l)
    navigate('/')
    setMenuOpen(false)
  }

  const slugs = langSlugs[lang]

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link to="/" className="logo-link" onClick={() => setMenuOpen(false)}>
          <img src={LOGO} alt="Asta Ness" className="logo" width="150" height="45" />
        </Link>

        <button
          className={`burger${menuOpen ? ' open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(v => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`main-nav${menuOpen ? ' open' : ''}`}>
          <ul>
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>{t.nav.home}</Link>
            </li>
            <li>
              <a href="/#tjenester" onClick={() => setMenuOpen(false)}>{t.nav.services}</a>
            </li>
            <li>
              <a href="/#portfolio" onClick={() => setMenuOpen(false)}>{t.nav.portfolio}</a>
            </li>
            <li>
              <Link to={slugs.wp} onClick={() => setMenuOpen(false)}>{t.nav.wpBenefits}</Link>
            </li>
            <li>
              <Link to={slugs.prices} onClick={() => setMenuOpen(false)}>{t.nav.prices}</Link>
            </li>
            <li>
              <a href="/#kontakt" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a>
            </li>
            <li>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-linkedin"
                aria-label="LinkedIn"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </li>
          </ul>

          <div className="lang-switcher">
            {Object.keys(translations).map(l => (
              <button
                key={l}
                className={`lang-btn${lang === l ? ' active' : ''}`}
                onClick={() => handleLangSwitch(l)}
              >
                {translations[l].langLabel}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
