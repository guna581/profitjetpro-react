import { CTA, Section, Check, usePageTitle, wa } from '../ui.jsx'

const PLANS = [
  {
    icon: '👤', name: 'Leads', tag: 'For enquiry-driven businesses',
    desc: 'Loan & insurance agents, travel, education, interiors, contractors…',
    items: ['24/7 AI replies in Tamil / English / Tanglish', 'Custom lead capture — you define the fields', 'FAQ & services answers from your knowledge base', 'Team inbox + mobile app'],
  },
  {
    icon: '📅', name: 'Appointments', tag: 'For slot-based businesses',
    desc: 'Salons, clinics, labs, gyms, tuition centres, service centres…',
    items: ['Everything in Leads', 'Appointment booking in the chat', 'Your services with duration & pricing', 'Booking alerts to your phone'],
  },
  {
    icon: '🛒', name: 'Selling', tag: 'For product businesses', highlight: true,
    desc: 'Pharmacies, groceries, restaurants, boutiques, jewellery…',
    items: ['Everything in Appointments', 'Product catalog + AI order taking', 'UPI QR payments with AI screenshot verification', 'Delivery live-location & directions'],
  },
  {
    icon: '🏠', name: 'Real Estate', tag: 'For property professionals',
    desc: 'Brokers, builders, plot developers, rental agents, PG operators…',
    items: ['Everything in Leads', 'Property catalog with photos in chat', 'Price & address privacy controls', 'Buyer requirement qualification'],
  },
]

export default function Plans() {
  usePageTitle('Plans')
  return (
    <>
      <Section
        eyebrow="Plans"
        title="A plan shaped around your business type"
        sub="Four plan families, each in three sizes based on team members and conversation volume. Every plan includes done-for-you setup, the mobile app and support."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p) => (
            <div key={p.name}
              className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${p.highlight ? 'border-brand-500 ring-2 ring-brand-500/20' : 'border-slate-200'}`}>
              {p.highlight && <span className="mb-3 self-start rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">Most popular</span>}
              <div className="text-3xl">{p.icon}</div>
              <h3 className="mt-2 text-xl font-extrabold text-ink">{p.name}</h3>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{p.tag}</p>
              <p className="mt-2 text-sm text-slate-500">{p.desc}</p>
              <ul className="mt-4 flex-1 space-y-2.5 text-sm">
                {p.items.map((t) => <Check key={t}>{t}</Check>)}
              </ul>
              <a href={wa(`Hi! I'm interested in the ${p.name} plan of ProfitJet Pro. Please share the pricing for my business.`)}
                 target="_blank" rel="noopener noreferrer"
                 className={`mt-6 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition ${p.highlight ? 'bg-brand-600 text-white hover:bg-brand-700' : 'border border-brand-600 text-brand-700 hover:bg-brand-50'}`}>
                Get pricing on WhatsApp
              </a>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
          Pricing depends on your business type, team size and monthly conversation volume — message us and
          you'll have an exact quote within minutes, no forms, no callbacks, no pressure.
          Annual plans include <strong>2 months free</strong>.
        </p>
      </Section>

      <section className="bg-gradient-to-r from-brand-700 to-emerald-600">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Not sure which plan fits?</h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50">Tell our AI what you do — it will recommend the right plan and book a free call with our team.</p>
          <div className="mt-7"><CTA large light text="Hi! Which ProfitJet Pro plan suits my business? Let me tell you what I do." label="Find my plan on WhatsApp" /></div>
        </div>
      </section>
    </>
  )
}
