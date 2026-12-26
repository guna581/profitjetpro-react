import { useEffect, useRef, useState } from 'react'
import { Routes, Route, Link, NavLink, Navigate, useLocation, useParams } from 'react-router-dom'
import { wa, CTA, WaIcon, PageLink, SUPPORT_EMAIL } from './ui.jsx'
import { PRODUCTS } from './products.js'
import Hub from './pages/Hub.jsx'
import WhatsAppLayout from './pages/WhatsAppLayout.jsx'
import Home from './pages/Home.jsx'
import { DemoIndex, DemoPage } from './pages/Demos.jsx'
import Features from './pages/Features.jsx'
import Industries from './pages/Industries.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Plans from './pages/Plans.jsx'
import Voice from './pages/products/Voice.jsx'
import Gym from './pages/products/Gym.jsx'
import RealEstate from './pages/products/RealEstate.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Terms from './pages/Terms.jsx'
import Privacy from './pages/Privacy.jsx'
import Refund from './pages/Refund.jsx'

const NAV = [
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

/** Old WhatsApp-era URLs (/demo/:slug etc.) now live under /whatsapp. */
function LegacyDemoRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/whatsapp/demo/${slug}`} replace />
}

/** Desktop "Products" dropdown — opens on hover or click, closes on outside click / Escape. */
function ProductsMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()
  const active = PRODUCTS.some((p) => pathname.startsWith(p.path))
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="true"
        className={`flex items-center gap-1 text-sm font-medium transition ${active ? 'text-brand-700' : 'text-slate-600 hover:text-ink'}`}>
        Products
        <svg className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 pt-3">
          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
            {PRODUCTS.map((p) => (
              <Link key={p.key} to={p.path} className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${p.tone.bg}`}>{p.icon}</div>
                <div>
                  <p className="text-sm font-bold text-ink">{p.name}</p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-500">{p.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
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
            <ProductsMenu />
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
          <nav className="border-t border-slate-100 bg-white px-5 pb-5 pt-3 md:hidden">
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">Products</p>
            {PRODUCTS.map((p) => (
              <NavLink key={p.key} to={p.path} className="flex items-center gap-3 py-2.5 text-sm font-medium text-slate-700">
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-base ${p.tone.bg}`}>{p.icon}</span>
                {p.name}
              </NavLink>
            ))}
            <div className="my-2 border-t border-slate-100" />
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className="block py-2.5 text-sm font-medium text-slate-700">{n.label}</NavLink>
            ))}
            <div className="pt-3"><CTA label="WhatsApp us" /></div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Hub />} />

          {/* WhatsApp AI Assistant */}
          <Route path="/whatsapp" element={<WhatsAppLayout />}>
            <Route index element={<Home />} />
            <Route path="demo" element={<DemoIndex />} />
            <Route path="demo/:slug" element={<DemoPage />} />
            <Route path="features" element={<Features />} />
            <Route path="industries" element={<Industries />} />
            <Route path="how-it-works" element={<HowItWorks />} />
            <Route path="plans" element={<Plans />} />
          </Route>

          {/* Other products */}
          <Route path="/voice" element={<Voice />} />
          <Route path="/gym" element={<Gym />} />
          <Route path="/real-estate" element={<RealEstate />} />

          {/* Company & legal — shared by every ProfitJet Pro product and subdomain */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund-policy" element={<Refund />} />

          {/* Legacy URLs from when the site was WhatsApp-only */}
          <Route path="/demo" element={<Navigate to="/whatsapp/demo" replace />} />
          <Route path="/demo/:slug" element={<LegacyDemoRedirect />} />
          <Route path="/features" element={<Navigate to="/whatsapp/features" replace />} />
          <Route path="/industries" element={<Navigate to="/whatsapp/industries" replace />} />
          <Route path="/how-it-works" element={<Navigate to="/whatsapp/how-it-works" replace />} />
          <Route path="/plans" element={<Navigate to="/whatsapp/plans" replace />} />

          <Route path="*" element={<Hub />} />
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
          <div className="grid gap-10 md:grid-cols-5">
            <div className="md:col-span-2">
              <img src="/profitjet-logo-text-transparent-dark.png" alt="ProfitJet Pro" className="h-9 w-auto" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                AI-powered business software from AdBrainz Technologies — WhatsApp and voice assistants that
                answer customers 24/7, and management software for gyms and real-estate teams. Tamil, English and Tanglish.
              </p>
              <p className="mt-4 text-sm text-slate-400">
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">{SUPPORT_EMAIL}</a>
                <span className="mx-2 text-slate-600">·</span>
                <a href={wa()} target="_blank" rel="noopener noreferrer" className="hover:text-white">+91 72006 02721</a>
              </p>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold text-white">Products</p>
              <div className="flex flex-col gap-2">
                {PRODUCTS.map((p) => <PageLink key={p.key} to={p.path}>{p.name}</PageLink>)}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold text-white">WhatsApp AI Assistant</p>
              <div className="flex flex-col gap-2">
                <PageLink to="/whatsapp/demo">Demos</PageLink>
                <PageLink to="/whatsapp/features">Features</PageLink>
                <PageLink to="/whatsapp/industries">Industries</PageLink>
                <PageLink to="/whatsapp/how-it-works">How it works</PageLink>
                <PageLink to="/whatsapp/plans">Plans</PageLink>
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-bold text-white">Company</p>
              <div className="flex flex-col gap-2">
                <PageLink to="/about">About us</PageLink>
                <PageLink to="/contact">Contact</PageLink>
                <PageLink to="/terms">Terms &amp; Conditions</PageLink>
                <PageLink to="/privacy">Privacy Policy</PageLink>
                <PageLink to="/refund-policy">Refund &amp; Cancellation</PageLink>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-700/60 pt-6 text-xs leading-relaxed text-slate-500">
            <p>© 2026 AdBrainz Technologies · Technology Partner for Business Growth · Karaikudi, Tamil Nadu, India</p>
            <p className="mt-1">
              ProfitJet Pro and all products on profitjetpro.com and its subdomains are operated by AdBrainz Technologies and governed by the
              Terms, Privacy and Refund policies linked above. Independent platform — not affiliated with, sponsored or endorsed by
              WhatsApp LLC or Meta Platforms, Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
