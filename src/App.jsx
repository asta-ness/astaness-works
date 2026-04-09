import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useParams, useNavigate, useLocation } from 'react-router-dom'
import { LangContext, translations } from './i18n/index.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Prices from './pages/Prices.jsx'
import WordPressBenefits from './pages/WordPressBenefits.jsx'

const LANGS = ['no', 'en', 'lt']

function detectInitialLang() {
  const stored = localStorage.getItem('lang')
  if (stored && LANGS.includes(stored)) return stored
  const browser = navigator.language.toLowerCase()
  if (browser.startsWith('lt')) return 'lt'
  if (browser.startsWith('nb') || browser.startsWith('no')) return 'no'
  if (browser.startsWith('en')) return 'en'
  return 'no'
}

// Maps route segment to page key
const PAGE_KEYS = {
  // Norwegian
  'priser': 'prices',
  'wordpress-fordeler': 'wp',
  // English
  'prices': 'prices',
  'wordpress-benefits': 'wp',
  // Lithuanian
  'kainos': 'prices',
  'wordpress-pranasumai': 'wp',
}

function AppRoutes({ lang, setLang }) {
  const t = translations[lang]

  const pricesSlug = lang === 'en' ? 'prices' : lang === 'lt' ? 'kainos' : 'priser'
  const wpSlug = lang === 'en' ? 'wordpress-benefits' : lang === 'lt' ? 'wordpress-pranasumai' : 'wordpress-fordeler'

  return (
    <LangContext.Provider value={{ t, lang, setLang }}>
      <Header />
      <main>
        <Routes>
          {/* Language prefix redirect */}
          <Route path="/en" element={<LangRedirect lang="en" setLang={setLang} />} />
          <Route path="/lt" element={<LangRedirect lang="lt" setLang={setLang} />} />
          <Route path="/no" element={<LangRedirect lang="no" setLang={setLang} />} />

          {/* Main pages */}
          <Route path="/" element={<Home />} />
          <Route path="/priser" element={<Prices />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/kainos" element={<Prices />} />
          <Route path="/wordpress-fordeler" element={<WordPressBenefits />} />
          <Route path="/wordpress-benefits" element={<WordPressBenefits />} />
          <Route path="/wordpress-pranasumai" element={<WordPressBenefits />} />

          {/* Catch-all redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </LangContext.Provider>
  )
}

function LangRedirect({ lang, setLang }) {
  const navigate = useNavigate()
  useEffect(() => {
    setLang(lang)
    navigate('/', { replace: true })
  }, [lang, setLang, navigate])
  return null
}

export default function App() {
  const [lang, setLang] = useState(detectInitialLang)

  function handleSetLang(l) {
    setLang(l)
    localStorage.setItem('lang', l)
  }

  return (
    <BrowserRouter>
      <AppRoutes lang={lang} setLang={handleSetLang} />
    </BrowserRouter>
  )
}
