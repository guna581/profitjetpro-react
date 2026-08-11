import { CTA, Section, Card, usePageTitle } from '../ui.jsx'

export default function About() {
  usePageTitle('About')
  return (
    <>
      <Section
        eyebrow="About us"
        title="AdBrainz Technologies"
        sub="Technology Partner for Business Growth — Karaikudi, Tamil Nadu."
      >
        <div className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-slate-700">
          <p>
            We build technology that helps local businesses <strong>get more customers, manage their
            business efficiently and save time</strong>. ProfitJet Pro is our flagship product — born from a
            simple observation: businesses in Tamil Nadu live on WhatsApp, but nobody can reply
            24 hours a day. Now their AI can.
          </p>
          <p>
            We're not a faraway software company. We understand Tanglish, UPI-first payments, shop
            timings, festival rushes and how a pharmacy in Karaikudi actually talks to its customers —
            because that's where we're from. Every feature in ProfitJet Pro exists because a real
            business needed it.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card icon="🤖" title="AI Solutions">WhatsApp AI assistants, chatbots, lead qualification and custom AI workflows.</Card>
          <Card icon="🌐" title="Websites & E-commerce">Business websites, online stores, landing pages, hosting and maintenance.</Card>
          <Card icon="📱" title="Software & Apps">CRM, billing, inventory, booking systems, Android & iOS apps.</Card>
          <Card icon="📈" title="Digital Marketing">Meta & Google ads, lead-generation campaigns, SEO and social media management.</Card>
        </div>
      </Section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center">
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Let's grow your business together</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">Whether it's ProfitJet Pro or a website, app or campaign — start with a WhatsApp message.</p>
          <div className="mt-7"><CTA large text="Hi AdBrainz! I'd like to discuss my business requirements." label="Message AdBrainz on WhatsApp" /></div>
        </div>
      </section>
    </>
  )
}
