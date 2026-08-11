import { CTA, Section, usePageTitle } from '../ui.jsx'

const STEPS = [
  { n: '1', title: 'Free demo chat', desc: 'Message us on WhatsApp — you\'ll be talking to the ProfitJet Pro AI itself. Ask it anything about your business type and watch how it handles you as a customer.' },
  { n: '2', title: 'We understand your business', desc: 'A short call with our team: your products or services, prices, timings, how you want orders, bookings and leads handled.' },
  { n: '3', title: 'Done-for-you setup', desc: 'We set up your WhatsApp Business number on the official API, feed your catalog, train your AI and configure payments — you don\'t touch anything technical.' },
  { n: '4', title: 'Test together, then go live', desc: 'You message your own number and see your AI in action. We fine-tune the answers with you until it sounds exactly right.' },
  { n: '5', title: 'You run it from the app', desc: 'Install the ProfitJet Pro app — every chat, lead, order and payment on your phone, with alerts only when a human is actually needed.' },
]

const FAQS = [
  { q: 'Do I need a new SIM / number?', a: 'Either works. We can set up a fresh number, or convert your existing business number to the official WhatsApp Business API. Note: an existing number moves out of the normal WhatsApp app — all its chats then flow through ProfitJet Pro.' },
  { q: 'Is this official? Will my number get banned?', a: 'ProfitJet Pro runs on the official WhatsApp Business Cloud API by Meta — the same infrastructure large companies use. No unofficial mods, no ban risk from our side.' },
  { q: 'What if the AI gives a wrong answer?', a: 'The AI only answers from YOUR approved business information — it does not invent prices or offers. Anything it is unsure about goes straight to your team with a notification.' },
  { q: 'Can my staff still reply personally?', a: 'Always. Your team can jump into any conversation from the app or web dashboard; the AI steps aside automatically the moment a human takes over.' },
  { q: 'How long does setup take?', a: 'Typically 1–2 working days from our call to going live, including WhatsApp approval times. We do the heavy lifting.' },
  { q: 'What does it cost?', a: 'Plans depend on your business type and size — message us on WhatsApp and after a couple of quick questions you\'ll get an exact quote on the same chat.' },
]

export default function HowItWorks() {
  usePageTitle('How it works')
  return (
    <>
      <Section
        eyebrow="How it works"
        title="From first chat to fully automated in days"
        sub="No technical knowledge needed on your side — we handle everything."
      >
        <div className="mx-auto max-w-3xl">
          <ol className="relative space-y-8 border-l-2 border-brand-100 pl-8">
            {STEPS.map((s) => (
              <li key={s.n} className="relative">
                <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white ring-4 ring-white">{s.n}</span>
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 text-slate-600">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tint eyebrow="FAQ" title="Common questions">
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink">
                {f.q}
                <span className="ml-4 text-brand-600 transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">
          <CTA large text="Hi! I have a few questions about ProfitJet Pro." label="Ask anything on WhatsApp" />
        </div>
      </Section>
    </>
  )
}
