import { CTA, Section, Check, usePageTitle } from '../ui.jsx'

const Block = ({ icon, title, sub, items, flip = false }) => (
  <div className="grid items-center gap-10 lg:grid-cols-2">
    <div className={flip ? 'lg:order-2' : ''}>
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-3xl">{icon}</div>
      <h3 className="text-2xl font-extrabold text-ink">{title}</h3>
      <p className="mt-2 text-slate-600">{sub}</p>
    </div>
    <ul className={`space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${flip ? 'lg:order-1' : ''}`}>
      {items.map((t) => <Check key={t}>{t}</Check>)}
    </ul>
  </div>
)

export default function Features() {
  usePageTitle('Features')
  return (
    <>
      <Section
        eyebrow="Features"
        title="Everything your WhatsApp needs to sell"
        sub="One platform: AI conversations, sales pipeline, payments, team inbox and a mobile app."
      >
        <div className="space-y-16">
          <Block icon="🤖" title="AI that talks like your best employee"
            sub="Trained on your business — your products, prices, timings, rules and tone."
            items={[
              'Instant replies 24/7 in Tamil, English and Tanglish',
              'Answers from YOUR knowledge base and catalog — no made-up information',
              'Understands loose typing and typos ("paracetamal irukka?")',
              'Hands over to your team the moment a human is needed — and goes silent',
              'Working-hours aware: tells customers when you will respond',
            ]} />
          <Block flip icon="🛒" title="Orders & UPI payments on autopilot"
            sub="From enquiry to paid order without you touching the phone."
            items={[
              'Product catalog with prices and photos the AI shares in chat',
              'Order references (ORD-x) with automatic totals',
              'Your UPI QR sent automatically with the exact amount',
              'AI vision checks payment screenshots and flags fakes',
              'Mark paid → customer gets an instant confirmation message',
              'Delivery businesses: AI collects live location; you get a Directions button',
            ]} />
          <Block icon="📅" title="Leads & appointments, captured while you work"
            sub="Define what to collect — the AI gathers it conversation by conversation."
            items={[
              'Fully custom lead fields per business (you decide the questions)',
              'Appointment booking against your services and working hours',
              'Every lead and booking timestamped with reference IDs',
              'Real-estate mode: property catalog with photos, price/address privacy toggles',
            ]} />
          <Block flip icon="👥" title="A real team inbox"
            sub="Your whole team on one number, with control and accountability."
            items={[
              'Staff logins with roles & permissions you control',
              'Every outgoing message shows who sent it — AI, owner or staff',
              'Assign chats, add private notes, manage contacts',
              'Images, voice notes (with player), documents and locations — full media support',
              'Approved-template messages to restart conversations, with mistake-proof checks',
            ]} />
          <Block icon="📱" title="The ProfitJet Pro app"
            sub="Your business in your pocket — Android app included with every plan."
            items={[
              'Chats, leads, appointments, orders and payments in one place',
              'Smart push notifications: urgent chats alert instantly, AI-handled chats stay quiet',
              'Payment screenshot alerts with one-tap verify & mark-paid',
              'Add products, edit your AI knowledge, manage your team — from the phone',
            ]} />
        </div>
      </Section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center">
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">See every feature live, on your own phone</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">The demo takes 2 minutes — you chat, the AI sells. That's the product.</p>
          <div className="mt-7"><CTA large text="Hi! I'd like a live demo of ProfitJet Pro's features." label="Get a live demo on WhatsApp" /></div>
        </div>
      </section>
    </>
  )
}
