import { Link } from 'react-router-dom'
import { CTA, Section, Card, Check, usePageTitle, wa } from '../ui.jsx'

const Bubble = ({ from, children, time }) => (
  <div className={`flex ${from === 'me' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug shadow-sm
      ${from === 'me' ? 'rounded-br-sm bg-[#d9fdd3] text-slate-800' : 'rounded-bl-sm bg-white text-slate-800'}`}>
      {children}
      <span className="ml-2 align-bottom text-[10px] text-slate-400">{time}</span>
    </div>
  </div>
)

export default function Home() {
  usePageTitle('')
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-emerald-500">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-2">
          <div className="text-white">
            <p className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              For businesses in Tamil Nadu &amp; beyond
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Your WhatsApp replies to every customer. <span className="text-emerald-200">Even at 2 AM.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50">
              ProfitJet Pro puts a trained AI assistant on your WhatsApp number — it answers in Tamil,
              English or Tanglish, collects leads, books appointments, takes orders and even collects
              UPI payments. You watch it all from a mobile app.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CTA large light text="Hi! I saw profitjetpro.com — I want a free demo of ProfitJet Pro for my business." label="Get a free live demo" />
              <Link to="/how-it-works" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
                See how it works →
              </Link>
            </div>
            <p className="mt-6 text-sm text-emerald-100">
              ✓ Official WhatsApp Business API &nbsp; ✓ Done-for-you setup &nbsp; ✓ No technical knowledge needed
            </p>
          </div>

          {/* Chat mockup */}
          <div className="mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-3xl border-8 border-slate-900 bg-[#efeae2] shadow-2xl">
              <div className="flex items-center gap-3 bg-brand-800 px-4 py-3 text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">SV</div>
                <div>
                  <p className="text-sm font-semibold">Sri Velan Pharmacy</p>
                  <p className="text-[11px] text-emerald-200">online</p>
                </div>
              </div>
              <div className="space-y-2.5 px-3 py-4">
                <Bubble from="them" time="11:42 PM">Dolo 650 irukka? Home delivery pannuvingala?</Bubble>
                <Bubble from="me" time="11:42 PM">Irukku sir! Dolo 650 — ₹30 (15 tablets). Gandhipuram area kulla 45 nimisham la delivery pannuvom. Evvalavu strips venum? 😊</Bubble>
                <Bubble from="them" time="11:43 PM">2 strips. Location anuppuren</Bubble>
                <Bubble from="me" time="11:43 PM">Super! Order confirmed — ORD-114 · 2 × Dolo 650 = ₹60. Payment QR anuppuren, screenshot share pannunga 👇</Bubble>
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-[12px] text-slate-500 shadow-sm">
                    ✅ <em>Payment verified automatically · Owner notified</em>
                  </div>
                </div>
              </div>
              <div className="bg-[#f0f2f5] px-4 py-2.5 text-center text-[11px] text-slate-400">
                Handled 100% by ProfitJet Pro AI — while the owner slept
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pain */}
      <Section
        eyebrow="The problem"
        title="Every missed WhatsApp message is a lost customer"
        sub="Your customers message at night, on Sundays, during rush hour. If the reply comes late, they buy from whoever replied first."
      >
        <div className="grid gap-6 sm:grid-cols-3">
          <Card icon="🌙" title="Enquiries after closing time">Most product and price enquiries come after 8 PM — when nobody is replying.</Card>
          <Card icon="😓" title="Same questions, all day">Price? Available-ah? Timing? Address? Your team types the same answers hundreds of times.</Card>
          <Card icon="📉" title="Leads slip away silently">No record of who asked what. No follow-up. No idea how much business you lost.</Card>
        </div>
      </Section>

      {/* Solution / features preview */}
      <Section
        tint
        eyebrow="The solution"
        title="A trained AI employee inside your WhatsApp"
        sub="It knows your products, your prices, your timings and your rules — and it never sleeps, never forgets, never gets tired."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card icon="⚡" title="Replies in seconds, 24/7">Tamil, English or Tanglish — the AI matches your customer's own style automatically.</Card>
          <Card icon="🛒" title="Takes orders & payments">Shares product photos and prices, confirms orders, sends your UPI QR and verifies the payment screenshot with AI.</Card>
          <Card icon="📅" title="Books appointments">Customers book slots in the chat; you see the day's bookings on your phone.</Card>
          <Card icon="👤" title="Captures every lead">Name, need, budget, area — whatever YOU decide to collect, saved automatically.</Card>
          <Card icon="🙋" title="Knows when to call you">Tricky question? The AI hands the chat to your team and notifies your phone instantly.</Card>
          <Card icon="📱" title="Everything in one app">Chats, orders, leads, payments — the ProfitJet Pro app keeps your whole team in sync.</Card>
        </div>
        <div className="mt-10 text-center">
          <Link to="/features" className="font-semibold text-brand-700 underline-offset-4 hover:underline">Explore all features →</Link>
        </div>
      </Section>

      {/* Trust strip */}
      <Section
        eyebrow="Why ProfitJet Pro"
        title="Built for how business actually works here"
      >
        <div className="mx-auto grid max-w-4xl gap-x-12 gap-y-4 sm:grid-cols-2">
          <ul className="space-y-3">
            <Check>Speaks Tanglish naturally — "irukka?", "evvalavu?", "eppo open?"</Check>
            <Check>UPI-first payments with AI screenshot verification</Check>
            <Check>Official WhatsApp Business API — safe, no number bans</Check>
            <Check>Delivery businesses get customer live-location + directions</Check>
          </ul>
          <ul className="space-y-3">
            <Check>Done-for-you setup — we feed your products and train your AI</Check>
            <Check>Your team keeps full control — jump into any chat, anytime</Check>
            <Check>Staff logins with roles; every message shows who sent it</Check>
            <Check>Works for shops, clinics, salons, real estate and more</Check>
          </ul>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-brand-700 to-emerald-600">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Talk to our AI right now — that's the demo</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50">
            Message us on WhatsApp and you'll be chatting with ProfitJet Pro itself. Ask it anything about
            your business type — then imagine it working for <em>your</em> customers.
          </p>
          <div className="mt-8">
            <CTA large light text="Hi! Show me how ProfitJet Pro can work for my business." label="Chat with the AI now" />
          </div>
        </div>
      </section>
    </>
  )
}
