import { CTA, Section, usePageTitle, WaIcon, SUPPORT_EMAIL } from '../ui.jsx'

export default function Contact() {
  usePageTitle('Contact')
  return (
    <Section
      eyebrow="Contact"
      title="Talk to us — the fastest way is WhatsApp"
      sub="You'll get an instant reply from our WhatsApp AI Assistant (one of our products!), and our team follows up personally. Email works too."
    >
      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border-2 border-brand-500 bg-brand-50 p-8 text-center">
          <WaIcon className="mx-auto h-12 w-12 text-brand-600" />
          <h3 className="mt-4 text-xl font-extrabold text-ink">WhatsApp</h3>
          <p className="mt-1 text-lg font-semibold text-brand-700">+91 72006 02721</p>
          <p className="mt-2 text-sm text-slate-600">Replies 24/7 — powered by ProfitJet WhatsApp AI Assistant</p>
          <div className="mt-6"><CTA text="Hi! I'm contacting you from profitjetpro.com." label="Start chatting" /></div>
        </div>
        <div className="flex flex-col justify-center gap-6 rounded-2xl border border-slate-200 bg-white p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Company</p>
            <p className="mt-1 font-semibold text-ink">AdBrainz Technologies</p>
            <p className="text-sm text-slate-600">Technology Partner for Business Growth</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-1 inline-block text-sm font-semibold text-brand-700 hover:underline">{SUPPORT_EMAIL}</a>
            <p className="text-xs text-slate-500">Support, billing and policy questions for every ProfitJet Pro product</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Office</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              02/3134, Sarmajeeth Complex,<br />
              Near C.K. Mahal, Navarathna Nagar,<br />
              Burma Colony, Kalanivasal,<br />
              Karaikudi, Tamil Nadu — 630002
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Business hours</p>
            <p className="mt-1 text-sm text-slate-700">Mon–Sat · 10:00 AM – 7:00 PM IST<br /><span className="text-slate-500">(AI assistant answers 24/7)</span></p>
          </div>
        </div>
      </div>
    </Section>
  )
}
