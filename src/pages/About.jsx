import { Link } from 'react-router-dom'
import { CTA, Section, Card, usePageTitle } from '../ui.jsx'
import { PRODUCTS } from '../products.js'

export default function About() {
  usePageTitle('About')
  return (
    <>
      <Section
        eyebrow="About"
        title="Why ProfitJet Pro exists"
        sub="Built in Karaikudi, for businesses that live on WhatsApp, on the phone, and on the floor of their shop."
      >
        <div className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-slate-700">
          <p>
            Every shop, clinic, gym and agency we know has the same problem in different clothes: customers reach
            out at all hours — on WhatsApp, by phone, through an ad — and nobody can respond to all of them fast
            enough. Enquiries come at 11 PM. Calls ring out during the lunch rush. Renewals lapse because nobody
            reminded anyone. Customers who don't get a reply in minutes simply go to whoever answers first.
          </p>
          <p>
            <strong>ProfitJet Pro started as one answer to that problem</strong> — a trained AI assistant on a
            business's WhatsApp number that speaks Tamil, English and Tanglish the way customers actually type.
            Businesses then asked us for the same thing on their phone lines, and for software that ran the rest of
            the day: memberships and renewals for gyms, qualified buyers and site visits for real-estate teams.
          </p>
          <p>
            Today ProfitJet Pro is a family of products that share one idea: <strong>answer every customer,
            follow up every time, and give the owner the numbers on their phone.</strong> We're not a faraway
            software company. We understand "irukka?", UPI-first payments, shop timings and festival rushes —
            because we're from here. Every feature exists because a real business needed it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <Card icon="🎯" title="Each product does one job well">A WhatsApp assistant, a voice agent, a gym system, a real-estate buyer engine — focused products, not a hundred half-built tools.</Card>
          <Card icon="🤝" title="Done-for-you, always">We set up your account, load your data and train your AI with you. You never touch anything technical.</Card>
          <Card icon="🔒" title="Official & safe">Official WhatsApp Business Cloud API, trusted payment gateways and tenant-isolated data — no unofficial mods, no ban risk.</Card>
        </div>
      </Section>

      <Section tint eyebrow="The family" title="Four products, one platform">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <Link key={p.key} to={p.path}
              className={`rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md ${p.tone.ring}`}>
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl ${p.tone.bg}`}>{p.icon}</div>
              <h3 className="mt-4 font-bold text-ink">{p.name}</h3>
              <p className={`mt-1 text-sm font-medium ${p.tone.text}`}>{p.tagline}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="The company" title="A product family of AdBrainz Technologies">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-slate-700">
            ProfitJet Pro is built and operated by <strong>AdBrainz Technologies</strong>, Karaikudi, Tamil Nadu —
            a technology company helping businesses grow with AI, software and digital solutions. All ProfitJet Pro
            products, on profitjetpro.com and its subdomains, are governed by the same{' '}
            <Link to="/terms" className="font-semibold text-brand-700 underline underline-offset-2">Terms</Link>,{' '}
            <Link to="/privacy" className="font-semibold text-brand-700 underline underline-offset-2">Privacy Policy</Link> and{' '}
            <Link to="/refund-policy" className="font-semibold text-brand-700 underline underline-offset-2">Refund Policy</Link>.
            Learn more about the company at{' '}
            <a href="https://adbrainz.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">adbrainz.com</a>.
          </p>
        </div>
      </Section>

      <section className="bg-gradient-to-r from-brand-700 to-emerald-600">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-2xl font-extrabold sm:text-3xl">See what your business could be doing on autopilot</h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50">Message us — you'll be chatting with our WhatsApp AI Assistant itself within seconds.</p>
          <div className="mt-7"><CTA large light text="Hi! I read about ProfitJet Pro — show me which product fits my business." label="Chat with the AI now" /></div>
        </div>
      </section>
    </>
  )
}
