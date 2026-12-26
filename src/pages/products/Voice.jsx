import ProductPage from './ProductPage.jsx'
import { productByKey } from '../../products.js'

export default function Voice() {
  return (
    <ProductPage
      product={productByKey('voice')}
      badge="Inbound & outbound AI calling"
      headline={<>Every call answered. Every follow-up made. <span className="text-violet-200">By an AI that sounds local.</span></>}
      intro="ProfitJet Voice Agent picks up your business calls in Tamil, English or Tanglish, answers from your own business information, books appointments and captures the caller's details. Point it outward and it calls your leads, reminds your customers and follows up — without your team dialling a single number."
      ctaText="Hi! I'm interested in ProfitJet Voice Agent for my business calls. Can I hear a demo?"
      ctaLabel="Hear a live demo"
      problem={{
        title: 'Missed calls are missed customers',
        sub: 'Phone enquiries still decide a lot of business — and they come when your team is busy, driving, or closed.',
        cards: [
          { icon: '📵', title: 'Calls ring out', body: 'Lunch rush, after hours, all lines busy — the customer simply calls the next business on the list.' },
          { icon: '🔁', title: 'Follow-ups never happen', body: 'Payment reminders, appointment confirmations and lead callbacks pile up because nobody has time to dial.' },
          { icon: '🧾', title: 'Nothing is recorded', body: 'Who called, what they wanted, what was promised — it lives in someone\'s head, not in your system.' },
        ],
      }}
      features={{
        title: 'A phone agent that works your way',
        sub: 'Trained on your business, speaking the way your customers speak, available round the clock.',
        cards: [
          { icon: '📞', title: 'Inbound answering, 24/7', body: 'Answers every call instantly, handles common questions — timings, prices, availability, directions — and takes a message when a human is needed.' },
          { icon: '📤', title: 'Outbound calling campaigns', body: 'Appointment reminders, renewal and payment follow-ups, lead qualification calls, feedback calls — scheduled and made automatically.' },
          { icon: '🗣️', title: 'Natural Tamil, English & Tanglish', body: 'Realistic voices that switch language to match the caller. Barge-in supported — callers can interrupt, just like a real conversation.' },
          { icon: '📅', title: 'Books and confirms', body: 'Checks your slots, books the appointment, confirms it on WhatsApp — all inside one call.' },
          { icon: '👤', title: 'Captures every lead', body: 'Name, requirement, location, budget — saved to your dashboard with the call summary and recording.' },
          { icon: '🙋', title: 'Transfers to your team', body: 'Urgent or complex? The agent transfers to a human or schedules a callback, and notifies your phone.' },
        ],
      }}
      extra={
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <div className="grid items-center gap-10 rounded-3xl border border-violet-100 bg-violet-50 p-8 md:grid-cols-2 md:p-12">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-violet-700">Also included</p>
                <h3 className="mt-2 text-2xl font-extrabold text-ink">A talking widget for your website</h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  The same voice agent can live on your website. Visitors click, speak, and get answers — the AI
                  navigates them to the right page, highlights what matters and captures the lead. Works alongside
                  your existing site with one line of code.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex gap-3"><span>🎙️</span><span>Visitors talk to your site in Tamil, English or Tanglish</span></li>
                  <li className="flex gap-3"><span>🧭</span><span>AI guides them to pages, sections and your WhatsApp</span></li>
                  <li className="flex gap-3"><span>👤</span><span>Leads land in the same dashboard as your call leads</span></li>
                  <li className="flex gap-3"><span>⏱️</span><span>Prepaid AI voice minutes — pay only for talk time</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      }
      steps={{
        title: 'Live in days, not months',
        sub: 'We do the setup with you. You just tell us about your business.',
        items: [
          { title: 'Tell us your business', body: 'Services, prices, timings, locations, the questions callers usually ask.' },
          { title: 'We train your agent', body: 'Voice, language, greeting, rules — and what to do when it should hand over to a human.' },
          { title: 'Connect your number', body: 'Forward your existing business number or get a new one. Outbound campaigns are set up from your dashboard.' },
          { title: 'Watch it work', body: 'Call logs, summaries, recordings and leads in your dashboard. Adjust anything, anytime.' },
        ],
      }}
      who={{
        title: 'For any business that lives on the phone',
        left: ['Clinics, hospitals and diagnostic labs', 'Real-estate, loan and insurance agencies', 'Schools, colleges and coaching centres', 'Service centres and repair businesses'],
        right: ['Showrooms and dealerships', 'Travel agencies and hotels', 'Gyms, salons and studios with appointments', 'Any team that cannot answer every call'],
      }}
      faq={[
        { q: 'Does it sound robotic?', a: 'No. It uses natural neural voices in Tamil, English and Tanglish, with realistic pacing. Callers can interrupt it mid-sentence, just like talking to a person.' },
        { q: 'What happens when it cannot answer?', a: 'It says so honestly, takes the caller\'s details and either transfers to your team or schedules a callback. It never invents an answer.' },
        { q: 'Can I keep my existing number?', a: 'Yes. Calls can be forwarded from your existing number, or we provide a dedicated number for the agent.' },
        { q: 'How is it priced?', a: 'A one-time setup fee plus prepaid AI voice minutes. You pay only for actual talk time. Ask us for the current plans on WhatsApp.' },
      ]}
    />
  )
}
