import { CTA, Section, Card, usePageTitle } from '../ui.jsx'

export default function About() {
  usePageTitle('About')
  return (
    <>
      <Section
        eyebrow="About"
        title="Why ProfitJet Pro exists"
        sub="Built in Karaikudi, for businesses that live on WhatsApp."
      >
        <div className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-slate-700">
          <p>
            Every shop, clinic and agency we know runs its business on WhatsApp — but nobody can reply
            24 hours a day. Enquiries come at 11 PM. Price questions arrive during the lunch rush.
            Customers who don't get a reply in minutes simply buy from whoever answers first.
          </p>
          <p>
            <strong>ProfitJet Pro was built to close that gap.</strong> It puts a trained AI assistant on
            your WhatsApp number — one that speaks Tamil, English and Tanglish the way your customers
            actually type, knows your products and prices, takes orders with UPI payments, books
            appointments and captures every lead. Your team stays in control from a mobile app, and the
            AI hands over the moment a human is needed.
          </p>
          <p>
            We're not a faraway software company. We understand "irukka?", UPI-first payments, shop
            timings and festival rushes — because we're from here. Every feature exists because a real
            business needed it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <Card icon="🎯" title="One job, done well">ProfitJet Pro does WhatsApp business automation — not a hundred half-built tools. Depth over breadth.</Card>
          <Card icon="🤝" title="Done-for-you, always">We set up your number, feed your catalog and train your AI with you. You never touch anything technical.</Card>
          <Card icon="🔒" title="Official & safe">Built on the official WhatsApp Business Cloud API by Meta — no unofficial mods, no ban risk.</Card>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="text-slate-700">
            ProfitJet Pro is a product of <strong>AdBrainz Technologies</strong> — a technology company
            helping businesses grow with AI, software and digital solutions. Learn more about the company
            at <a href="https://adbrainz.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">adbrainz.com</a>.
          </p>
        </div>
      </Section>

      <section className="bg-gradient-to-r from-brand-700 to-emerald-600">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-2xl font-extrabold sm:text-3xl">See what your WhatsApp could be doing</h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50">Message us — you'll be chatting with ProfitJet Pro itself within seconds.</p>
          <div className="mt-7"><CTA large light text="Hi! I read about ProfitJet Pro — show me how it works for my business." label="Chat with the AI now" /></div>
        </div>
      </section>
    </>
  )
}
