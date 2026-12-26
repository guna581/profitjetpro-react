import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export const WA_NUMBER = '917200602721'
export const SUPPORT_EMAIL = 'support@adbrainz.com'
export const wa = (text = "Hi! I want to know more about ProfitJet Pro.") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

/** Sets the document title per page. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ProfitJet Pro` : 'ProfitJet Pro — AI Business Software by AdBrainz Technologies'
  }, [title])
}

export const WaIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.51 14.94L2 22l5.2-1.49A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.88.9-3-.2-.31a8.13 8.13 0 1 1 6.81 3.74Zm4.45-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.19 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.46-.28Z" />
  </svg>
)

export const CTA = ({ text, label = 'Chat with us on WhatsApp', large = false, light = false }) => (
  <a
    href={wa(text)}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2.5 rounded-full font-semibold shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl
      ${large ? 'px-8 py-4 text-lg' : 'px-6 py-3 text-sm'}
      ${light ? 'bg-white text-brand-700 hover:bg-brand-50' : 'bg-brand-600 text-white hover:bg-brand-700'}`}
  >
    <WaIcon className={large ? 'h-6 w-6' : 'h-5 w-5'} />
    {label}
  </a>
)

export const Section = ({ id, eyebrow, title, sub, children, tint = false }) => (
  <section id={id} className={tint ? 'bg-slate-50' : 'bg-white'}>
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      {(eyebrow || title || sub) && (
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-600">{eyebrow}</p>}
          {title && <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>}
          {sub && <p className="mt-4 text-lg text-slate-600">{sub}</p>}
        </div>
      )}
      {children}
    </div>
  </section>
)

export const Card = ({ icon, title, children }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-2xl">{icon}</div>
    <h3 className="mb-1.5 text-base font-bold text-ink">{title}</h3>
    <p className="text-sm leading-relaxed text-slate-600">{children}</p>
  </div>
)

export const Check = ({ children }) => (
  <li className="flex items-start gap-2.5">
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
    <span className="text-slate-700">{children}</span>
  </li>
)

export const LegalPage = ({ title, updated, children }) => (
  <div className="mx-auto max-w-3xl px-5 py-16">
    <h1 className="text-3xl font-extrabold text-ink">{title}</h1>
    <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
    <div className="prose-sm mt-8 space-y-5 leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink">
      {children}
    </div>
    <div className="mt-12 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">
      Questions about this policy? Email <a className="font-semibold text-brand-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or <a className="font-semibold text-brand-700 underline" href={wa('Hi, I have a question about your policies.')}>message us on WhatsApp</a> — AdBrainz Technologies, Karaikudi, Tamil Nadu, India.
    </div>
  </div>
)

export const PageLink = ({ to, children }) => (
  <Link to={to} className="text-sm text-slate-400 transition hover:text-white">{children}</Link>
)
