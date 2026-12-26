import { NavLink, Outlet } from 'react-router-dom'

const SUB = [
  { to: '/whatsapp', label: 'Overview', end: true },
  { to: '/whatsapp/demo', label: 'Demos' },
  { to: '/whatsapp/features', label: 'Features' },
  { to: '/whatsapp/industries', label: 'Industries' },
  { to: '/whatsapp/how-it-works', label: 'How it works' },
  { to: '/whatsapp/plans', label: 'Plans' },
]

/** Sub-navigation shown on every WhatsApp AI Assistant page. */
export default function WhatsAppLayout() {
  return (
    <>
      <div className="sticky top-16 z-30 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="mr-3 hidden shrink-0 items-center gap-1.5 py-3 text-xs font-bold uppercase tracking-wider text-slate-400 sm:flex">
            <span>💬</span> WhatsApp AI Assistant
          </span>
          {SUB.map((s) => (
            <NavLink key={s.to} to={s.to} end={s.end}
              className={({ isActive }) => `shrink-0 border-b-2 px-3 py-3 text-sm font-medium transition
                ${isActive ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-600 hover:text-ink'}`}>
              {s.label}
            </NavLink>
          ))}
        </div>
      </div>
      <Outlet />
    </>
  )
}
