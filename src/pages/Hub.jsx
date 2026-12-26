import { Link } from 'react-router-dom'
import { CTA, Section, Card, Check, usePageTitle } from '../ui.jsx'
import { PRODUCTS } from '../products.js'

/** Hub homepage: ProfitJet Pro as the suite, one card per product. */
export default function Hub() {
  usePageTitle('')
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-slate-900 to-brand-900">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:py-28">
          <p className="mb-5 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200">
            AI business software · by AdBrainz Technologies
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            Software that <span className="text-brand-300">answers, sells and follows up</span> for your business
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            ProfitJet Pro is a family of AI-powered products for growing businesses — on WhatsApp, on the phone,
            and inside the software that runs your gym or real-estate sales team. Built in Tamil Nadu, speaking
            Tamil, English and Tanglish.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <CTA large text="Hi! I'm on profitjetpro.com — which ProfitJet Pro product fits my business?" label="Talk to us on WhatsApp" />
            <a href="#products" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              Explore the products ↓
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
            <span>✓ Done-for-you setup</span>
            <span>✓ Official WhatsApp Business API</span>
            <span>✓ Tamil · English · Tanglish</span>
            <span>✓ Support on WhatsApp</span>
          </div>
        </div>
      </section>

      {/* Products */}
      <Section
        id="products"
        eyebrow="Products"
        title="One platform. Every way your customers reach you."
        sub="Each product works on its own. Together they cover the whole journey — the first enquiry, the sale, and every renewal after it."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <Link key={p.key} to={p.path}
              className={`group flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${p.tone.ring}`}>
              <div className="flex items-start justify-between gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${p.tone.bg}`}>{p.icon}</div>
                {p.status === 'live'
                  ? <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">Live</span>
                  : <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Coming soon</span>}
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-ink">{p.name}</h3>
              <p className={`mt-1 text-sm font-semibold ${p.tone.text}`}>{p.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.desc}</p>
              <ul className="mt-5 space-y-2">
                {p.points.map((pt) => <Check key={pt}>{pt}</Check>)}
              </ul>
              <span className={`mt-6 text-sm font-bold ${p.tone.text} group-hover:underline`}>Learn more →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why */}
      <Section
        tint
        eyebrow="Why ProfitJet Pro"
        title="Built for how business actually works here"
        sub="We are not a faraway software company. Every product exists because a real business in Tamil Nadu needed it."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card icon="🗣️" title="Speaks your customer's language">Tamil, English and natural Tanglish — "irukka?", "evvalavu?", "eppo open?" — in chat and on calls.</Card>
          <Card icon="🤝" title="Done-for-you, always">We set up your account, load your data and train your AI with you. You never touch anything technical.</Card>
          <Card icon="🔒" title="Official & safe">Official WhatsApp Business API, trusted payment gateways and secure hosting — no unofficial mods, no shortcuts.</Card>
          <Card icon="📱" title="Runs from your phone">Every product has a mobile-friendly dashboard or Android app, so your team can work from anywhere.</Card>
        </div>
      </Section>

      {/* Who it's for */}
      <Section
        eyebrow="Who it's for"
        title="From a single shop to a sales team of twenty"
      >
        <div className="mx-auto grid max-w-4xl gap-x-12 gap-y-4 sm:grid-cols-2">
          <ul className="space-y-3">
            <Check>Shops, pharmacies, groceries and boutiques that sell on WhatsApp</Check>
            <Check>Clinics, salons, labs and tuition centres that run on appointments</Check>
            <Check>Agencies, agents and service businesses that live on enquiries</Check>
            <Check>Businesses that miss calls every day and want each one answered</Check>
          </ul>
          <ul className="space-y-3">
            <Check>Gyms and fitness studios chasing renewals every month</Check>
            <Check>Real-estate companies with a team handling 100+ enquiries a month</Check>
            <Check>Multi-branch businesses that need roles, reports and control</Check>
            <Check>Anyone who wants customers answered at 2 AM without hiring a night shift</Check>
          </ul>
        </div>
      </Section>

      {/* Company */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-14 text-center">
          <p className="text-slate-700">
            ProfitJet Pro is a product family of <strong>AdBrainz Technologies</strong>, Karaikudi, Tamil Nadu —
            a technology company helping businesses grow with AI, software and digital solutions.{' '}
            <Link to="/about" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">About us</Link>
            {' · '}
            <a href="https://adbrainz.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">adbrainz.com</a>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-brand-700 to-emerald-600">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Not sure which product you need?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50">
            Tell us about your business on WhatsApp. Our AI assistant replies instantly — and our team follows up
            with a live demo of the right product.
          </p>
          <div className="mt-8">
            <CTA large light text="Hi! I want to know which ProfitJet Pro product suits my business." label="Chat with us now" />
          </div>
        </div>
      </section>
    </>
  )
}
