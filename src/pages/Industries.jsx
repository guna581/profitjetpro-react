import { CTA, Section, usePageTitle, wa } from '../ui.jsx'

const IND = [
  { icon: '💊', name: 'Pharmacies & Medical Shops', desc: 'Take medicine orders with UPI payment, verify prescriptions with your team, collect delivery locations for fast home delivery.' },
  { icon: '💇', name: 'Salons & Beauty Parlours', desc: 'Slot booking day and night, service price answers, bridal enquiry capture — no more missed calls during a haircut.' },
  { icon: '🏥', name: 'Clinics, Dental & Labs', desc: 'Appointment booking, timing and fee questions answered, patient details collected before they arrive.' },
  { icon: '🏠', name: 'Real Estate Agents & Builders', desc: 'Property catalog with photos shared in chat, buyer requirements qualified automatically, site-visit bookings.' },
  { icon: '👗', name: 'Boutiques & Clothing Stores', desc: 'Catalog with photos and prices, size and stock questions, orders with payment — your shop stays open online.' },
  { icon: '🍽️', name: 'Restaurants & Home Food', desc: 'Menu sharing, order collection with totals, UPI payment and delivery-location capture for hot food, fast.' },
  { icon: '💰', name: 'Loan & Insurance Agents', desc: 'Every enquiry becomes a qualified lead with the exact details you need — amount, purpose, documents ready.' },
  { icon: '🎓', name: 'Institutes & Coaching Centres', desc: 'Course and fee questions answered instantly, demo class bookings, admission-season enquiries never missed.' },
  { icon: '🛠️', name: 'Services & Repairs', desc: 'AC, appliance, vehicle service — booking visits, capturing addresses and problems before your technician calls.' },
]

export default function Industries() {
  usePageTitle('Industries')
  return (
    <>
      <Section
        eyebrow="Industries"
        title="If your customers are on WhatsApp, this is for you"
        sub="The AI adapts to your business type — different skills, different questions, same result: no customer left waiting."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {IND.map((i) => (
            <div key={i.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-3 text-3xl">{i.icon}</div>
              <h3 className="mb-1.5 font-bold text-ink">{i.name}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{i.desc}</p>
              <a className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline"
                 href={wa(`Hi! I run a business like "${i.name}" — how would ProfitJet Pro work for me?`)}
                 target="_blank" rel="noopener noreferrer">
                Ask the AI about your business →
              </a>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-gradient-to-r from-brand-700 to-emerald-600">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Don't see your business type?</h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50">If customers message you, we can automate you. Tell us what you do — the AI will explain exactly how it would help.</p>
          <div className="mt-7"><CTA large light text="Hi! My business type is not listed — can ProfitJet Pro work for me?" label="Ask us on WhatsApp" /></div>
        </div>
      </section>
    </>
  )
}
