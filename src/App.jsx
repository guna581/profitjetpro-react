import { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { wa, CTA, WaIcon, PageLink } from './ui.jsx'
import Home from './pages/Home.jsx'
import { DemoIndex, DemoPage } from './pages/Demos.jsx'
import Features from './pages/Features.jsx'
import Industries from './pages/Industries.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Plans from './pages/Plans.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Terms from './pages/Terms.jsx'
import Privacy from './pages/Privacy.jsx'
import Refund from './pages/Refund.jsx'

const NAV = [
  { to: '/demo', label: 'Demos' },
  { to: '/features', label: 'Features' },
  { to: '/industries', label: 'Industries' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/plans', label: 'Plans' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

/** Sends a GA4 page_view on first load AND every in-app navigation. */
function Analytics() {
  const location = useLocation()
  useEffect(() => {
    // Defer one tick so the destination page's document.title is already set.
    const t = setTimeout(() => {
      window.gtag?.('event', 'page_view', {
        page_path: location.pathname + location.search,
        page_location: window.location.href,
        page_title: document.title,
      })
    }, 0)
    return () => clearTimeout(t)
  }, [location])
  return null
}

export default function App() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Analytics />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center">
            <img src="/profitjet-logo-text-transparent.png" alt="ProfitJet Pro" className="h-9 w-auto" />
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to}
                className={({ isActive }) => `text-sm font-medium transition ${isActive ? 'text-brand-700' : 'text-slate-600 hover:text-ink'}`}>
                {n.label}
              </NavLink>
            ))}
            <CTA label="WhatsApp us" />
          </nav>
          <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-slate-600 md:hidden" aria-label="Menu">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-100 bg-white px-5 pb-5 pt-2 md:hidden">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className="block py-2.5 text-sm font-medium text-slate-700">{n.label}</NavLink>
            ))}
            <div className="pt-3"><CTA label="WhatsApp us" /></div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo" element={<DemoIndex />} />
          <Route path="/demo/:slug" element={<DemoPage />} />
          <Route path="/features" element={<Features />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund-policy" element={<Refund />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Floating WhatsApp button */}
      <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
         className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-2xl transition hover:scale-110 hover:bg-brand-700">
        <WaIcon className="h-7 w-7" />
      </a>

      {/* Footer */}
      <footer className="bg-ink text-slate-300">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <img src="/profitjet-logo-text-transparent-dark.png" alt="ProfitJet Pro" className="h-9 w-auto" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Your WhatsApp number, powered by AI — answering customers, collecting leads, booking
                appointments and taking orders 24/7, in Tamil, English and Tanglish.
              </p>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold text-white">Product</p>
              <div className="flex flex-col gap-2">
                <PageLink to="/features">Features</PageLink>
                <PageLink to="/industries">Industries</PageLink>
                <PageLink to="/how-it-works">How it works</PageLink>
                <PageLink to="/plans">Plans</PageLink>
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold text-white">Company</p>
              <div className="flex flex-col gap-2">
                <PageLink to="/about">About us</PageLink>
                <PageLink to="/contact">Contact</PageLink>
                <PageLink to="/terms">Terms &amp; Conditions</PageLink>
                <PageLink to="/privacy">Privacy Policy</PageLink>
                <PageLink to="/refund-policy">Refund Policy</PageLink>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-700/60 pt-6 text-xs leading-relaxed text-slate-500">
            <p>© 2026 AdBrainz Technologies · Technology Partner for Business Growth · Karaikudi, Tamil Nadu, India</p>
            <p className="mt-1">An independent platform by AdBrainz Technologies. Not affiliated with, sponsored or endorsed by WhatsApp LLC or Meta Platforms, Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
