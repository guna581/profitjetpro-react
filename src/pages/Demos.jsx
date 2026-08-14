import { Link, useParams, Navigate } from 'react-router-dom'
import { CTA, usePageTitle, wa } from '../ui.jsx'

/* ---------- chat message renderers ---------- */

const Text = ({ from, children }) => (
  <div className={`flex ${from === 'c' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug shadow-sm
      ${from === 'c' ? 'rounded-br-sm bg-[#d9fdd3]' : 'rounded-bl-sm bg-white'} text-slate-800 whitespace-pre-line`}>
      {children}
    </div>
  </div>
)

const Photo = ({ src, caption }) => (
  <div className="flex justify-start">
    <div className="max-w-[82%] overflow-hidden rounded-2xl rounded-bl-sm bg-white shadow-sm">
      <img src={src} alt="" loading="lazy" className="h-40 w-64 object-cover" />
      <div className="px-3.5 py-2 text-[13px] leading-snug text-slate-800">{caption}</div>
    </div>
  </div>
)

const PayLink = ({ refNo, amount }) => (
  <div className="flex justify-start">
    <div className="max-w-[82%] overflow-hidden rounded-2xl rounded-bl-sm bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-emerald-50 px-3.5 py-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white">₹</span>
        <div>
          <p className="text-[13px] font-bold text-slate-800">Payment link · {refNo}</p>
          <p className="text-[12px] text-slate-500">Amount: {amount} · Secure payment</p>
        </div>
      </div>
      <div className="px-3.5 py-2 text-[12.5px] font-medium text-sky-600 underline">pay.profitjetpro.com/{refNo.toLowerCase()}</div>
    </div>
  </div>
)

const Note = ({ children }) => (
  <div className="flex justify-center px-4">
    <div className="rounded-lg bg-[#fdf3c7]/90 px-3 py-1.5 text-center text-[11.5px] font-medium text-amber-900 shadow-sm">
      {children}
    </div>
  </div>
)

/* ---------- the four demo conversations (complete, start to end) ---------- */

const DEMOS = {
  'product-selling': {
    icon: '🛍️', initials: 'TT', name: 'Trendy Threads Boutique', tag: 'Product Selling demo',
    title: 'Watch the AI sell a product — and collect the payment',
    sub: 'A customer messages a boutique at 9 PM. The AI shares products with photos, takes the order, sends a payment link and confirms — no human involved. Scroll through the full conversation.',
    messages: [
      { t: 'text', from: 'c', body: 'Hi! Do you have any new jacket collections?' },
      { t: 'text', from: 'ai', body: 'Welcome to Trendy Threads! 😊 Yes, our new winter collection just arrived. Here are today\'s highlights:' },
      { t: 'photo', src: '/demo/boutique.jpg', caption: 'New arrivals — fresh stock this week ✨' },
      { t: 'photo', src: '/demo/kurti.jpg', caption: 'Premium Denim Jacket — ₹1,499 · Free delivery' },
      { t: 'text', from: 'c', body: 'The denim jacket looks great! Do you have size M?' },
      { t: 'text', from: 'ai', body: 'Yes! Size M is in stock. Would you like Cash on Delivery or online payment? Online payment gets 5% off — just ₹1,424 🎉' },
      { t: 'text', from: 'c', body: "I'll pay online. How do I pay?" },
      { t: 'text', from: 'ai', body: 'Perfect! Please share your delivery address and I\'ll create your order.' },
      { t: 'text', from: 'c', body: '12, Gandhi Street, Sekkalai, Karaikudi' },
      { t: 'text', from: 'ai', body: 'Order created! 🛒\n\nOrder: ORD-88\nDenim Jacket (M) — ₹1,424\nDelivery: FREE\n\nHere is your secure payment link 👇' },
      { t: 'pay', refNo: 'ORD-88', amount: '₹1,424' },
      { t: 'note', body: '💳 Customer pays on the link — payment verified automatically' },
      { t: 'text', from: 'ai', body: 'Payment received ✅ Your order ORD-88 is confirmed!\n\nWe\'ll ship it today and send you the tracking details by evening. Thank you for shopping with us! 🙏' },
      { t: 'note', body: '🔔 Owner\'s phone: "New paid order ORD-88 — ₹1,424 · Trendy Threads"' },
      { t: 'text', from: 'c', body: 'That was so easy! Thank you 😍' },
      { t: 'text', from: 'ai', body: 'Anytime! Message us whenever you need something — we\'re here 24/7 😊' },
    ],
  },
  'real-estate': {
    icon: '🏠', initials: 'KR', name: 'KR Realty', tag: 'Real Estate demo',
    title: 'Watch the AI qualify a buyer — in natural Tanglish',
    sub: 'A buyer enquires the way real customers do — in Tamil-English mix. The AI answers every question, shares photos only when asked, and casually collects the name, property type, budget, area, interested property and site-visit plan — without ever feeling like a form. The yellow notes show what the agent receives.',
    messages: [
      { t: 'text', from: 'c', body: 'Vanakkam, veedu vangalam nu paakuren. Karaikudi la enna options irukku?' },
      { t: 'text', from: 'ai', body: 'Vanakkam sir! 😊 Kandippa help panren. Neenga independent veedu paakureengala, illa flat ah plot ah?' },
      { t: 'text', from: 'c', body: 'Independent veedu dhaan venum' },
      { t: 'text', from: 'ai', body: 'Super sir! Budget approximate ah evvalavu vachirukeenga? Adhu theriyum na correct ah match panni kaatta mudiyum.' },
      { t: 'text', from: 'c', body: '60 lakhs varaikkum pogalam' },
      { t: 'text', from: 'ai', body: 'Nalla budget sir 👍 Entha area la venum? Sekkalai, Kalanivasal, Muthupattinam side la ippo nalla properties irukku.' },
      { t: 'text', from: 'c', body: 'Sekkalai side nallarukum. School pakkathula irundha innum nallathu' },
      { t: 'text', from: 'ai', body: 'Sekkalai la unga budget ku rendu semma options irukku sir — rendume nalla schools ku 5 nimisha distance dhaan. Photos anuppattuma?' },
      { t: 'text', from: 'c', body: 'Aama, anupunga' },
      { t: 'photo', src: '/demo/house1.jpg', caption: 'Green Park Villa — 3BHK · 1,650 sq.ft · ₹58 L · East facing · DTCP approved' },
      { t: 'photo', src: '/demo/house2.jpg', caption: 'Lakeview House — 3BHK · 1,500 sq.ft · ₹55 L · Corner plot' },
      { t: 'text', from: 'c', body: 'First veedu semma irukku! Patta clear ah? Loan kedaikuma?' },
      { t: 'text', from: 'ai', body: 'Green Park Villa nalla choice sir! ✅ Patta clear, documents ellam ready. Bank loan ku naanga full ah assist pannuvom — SBI & Canara la nalla rates kedaikum. Innum oru plus — east facing, vaastu prakaram romba nallathu 😊' },
      { t: 'text', from: 'c', body: 'Seri, direct ah paakanum. Eppo varalam?' },
      { t: 'text', from: 'ai', body: 'Kandippa sir! Site visit ku Saturday 10:30 AM illa Sunday 11:00 AM — ethu convenient? Unga peru um sollunga, visit arrange panren.' },
      { t: 'text', from: 'c', body: 'Saturday ok. En peru Ramesh. Oru 2 month kulla vangidanum nu plan' },
      { t: 'text', from: 'ai', body: 'Semma Ramesh sir! ✅\n\n🏠 Green Park Villa\n📅 Saturday, 10:30 AM\n\nFriday anniku location & directions anuppuren. Namma agent Suresh angaye ungala meet pannuvaru. Paathutu decide pannunga, pressure illa 😊' },
      { t: 'note', body: '👤 Lead captured LD-45: Ramesh · Independent house · ₹60 L · Sekkalai (near schools) · Interested: Green Park Villa · Site visit: Saturday 10:30 AM' },
      { t: 'note', body: '🔥 AI graded: Serious Buyer (88/100) — "Clear budget, 2-month timeline, site visit booked"' },
      { t: 'note', body: '🔔 Owner\'s phone: "New Serious Buyer — Ramesh, ₹60 L. Call today."' },
      { t: 'text', from: 'c', body: 'Nandri! Saturday paakalam 👍' },
      { t: 'text', from: 'ai', body: 'Nandri sir! Adhukulla property pathi edhavadhu doubt irundha, eppo venum na message pannunga 😊' },
    ],
  },
  'clinic-booking': {
    icon: '🦷', initials: 'SD', name: 'Smile Dental Clinic', tag: 'Appointment Booking demo',
    title: 'Watch the AI book an appointment — start to finish',
    sub: 'A patient messages after clinic hours. The AI answers the price, offers slots, books the appointment — and the clinic\'s app updates instantly. Scroll through the full conversation.',
    messages: [
      { t: 'text', from: 'c', body: 'Hi, do you do teeth cleaning? What\'s the cost?' },
      { t: 'text', from: 'ai', body: 'Hello! Yes we do 🦷\n\nTeeth Cleaning — ₹800 (30 minutes)\nDone by Dr. Priya with ultrasonic scaling.\n\nWould you like to book a slot?' },
      { t: 'text', from: 'c', body: 'Yes. Do you have anything tomorrow evening?' },
      { t: 'text', from: 'ai', body: 'Tomorrow evening we have two slots available:\n\n🕔 5:00 PM\n🕡 6:30 PM\n\nWhich one suits you?' },
      { t: 'text', from: 'c', body: '6:30 PM works.' },
      { t: 'text', from: 'ai', body: 'Great choice! May I have your name for the booking?' },
      { t: 'text', from: 'c', body: 'Priya Shankar' },
      { t: 'text', from: 'ai', body: 'All set, Priya! ✅\n\n📅 Appointment: APT-23\n🦷 Teeth Cleaning with Dr. Priya\n🕡 Tomorrow, 6:30 PM\n\nWe\'ll send you a reminder before your visit. Please arrive 10 minutes early.' },
      { t: 'note', body: '📅 Appointment APT-23 saved · Doctor\'s schedule updated automatically' },
      { t: 'note', body: '🔔 When the clinic confirms, the patient gets an automatic confirmation message' },
      { t: 'text', from: 'ai', body: '✅ Your appointment is confirmed!\nService: Teeth Cleaning\nWhen: Tomorrow, 6:30 PM\n\nSee you then! 🙏 Reply here if you need to change the time.' },
      { t: 'text', from: 'c', body: 'Perfect, thank you!' },
      { t: 'text', from: 'ai', body: 'You\'re welcome! If you have any questions before your visit, just message us here 😊' },
    ],
  },
  'lead-collection': {
    icon: '👤', initials: 'SP', name: 'SunPower Solar', tag: 'Lead Collection demo',
    title: 'Watch the AI turn an ad click into a qualified lead',
    sub: 'A homeowner clicks a Meta ad and lands on WhatsApp. The AI answers the subsidy question, collects every detail the business needs, and books a free inspection. Scroll through the full conversation.',
    messages: [
      { t: 'text', from: 'c', body: 'Saw your ad about the solar subsidy. How much does it cost for a house?' },
      { t: 'text', from: 'ai', body: 'Thanks for reaching out! ☀️ The cost depends on your usage. Quick question — what\'s your average monthly electricity bill?' },
      { t: 'text', from: 'c', body: 'Around ₹3,000 per month.' },
      { t: 'text', from: 'ai', body: 'Perfect — a 3kW system is the right fit for you.\n\n💰 Subsidy: up to ₹78,000 under PM Surya Ghar\n⚡ Your bill drops by up to 90%\n📉 Full payback in 4–5 years\n\nWould you like an exact quote?' },
      { t: 'text', from: 'c', body: 'Sounds good. Is EMI available?' },
      { t: 'text', from: 'ai', body: 'Yes! Easy EMI options through leading banks 👍\n\nThe best next step is a FREE roof inspection — our engineer measures your roof and gives you the exact price with subsidy. Which area are you in?' },
      { t: 'text', from: 'c', body: 'Burma Colony, Karaikudi.' },
      { t: 'text', from: 'ai', body: 'We serve Burma Colony! Our engineer is available this Sunday at 11:00 AM for a free inspection. Shall I book it? May I have your name?' },
      { t: 'text', from: 'c', body: 'Kumar. Sunday 11 AM is fine.' },
      { t: 'text', from: 'ai', body: 'Booked! ✅\n\n👷 Free Roof Inspection\n📅 Sunday, 11:00 AM\n📍 Burma Colony, Karaikudi\n\nOur engineer Suresh will call you 30 minutes before arriving. No charges, no obligation!' },
      { t: 'note', body: '👤 Lead captured LD-52: Kumar · Burma Colony · EB bill ₹3,000 · 3kW · Inspection Sunday' },
      { t: 'note', body: '🔔 Owner\'s phone: "New lead from Meta Ad — Kumar, inspection booked Sunday"' },
      { t: 'text', from: 'c', body: 'Great, thank you!' },
      { t: 'text', from: 'ai', body: 'Thank you, Kumar! If you have any questions before Sunday, just message here anytime 😊' },
    ],
  },
}

/* ---------- phone frame ---------- */

function Phone({ demo }) {
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="overflow-hidden rounded-3xl border-8 border-slate-900 shadow-2xl">
        <div className="flex items-center gap-3 bg-brand-800 px-4 py-3 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">{demo.initials}</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{demo.name}</p>
            <p className="text-[11px] text-emerald-200">online · replies in seconds</p>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">AI</span>
        </div>
        <div className="h-[560px] space-y-2.5 overflow-y-auto bg-[#efeae2] px-3 py-4">
          {demo.messages.map((m, i) => {
            if (m.t === 'photo') return <Photo key={i} src={m.src} caption={m.caption} />
            if (m.t === 'pay') return <PayLink key={i} refNo={m.refNo} amount={m.amount} />
            if (m.t === 'note') return <Note key={i}>{m.body}</Note>
            return <Text key={i} from={m.from}>{m.body}</Text>
          })}
          <div className="pt-2 text-center text-[11px] text-slate-400">— end of conversation —</div>
        </div>
        <div className="bg-[#f0f2f5] px-4 py-2.5 text-center text-[11px] text-slate-500">
          Scroll inside the phone to read the full chat ↑
        </div>
      </div>
    </div>
  )
}

/* ---------- pages ---------- */

export function DemoIndex() {
  usePageTitle('Live Demos')
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-600">Demos</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">See ProfitJet Pro in action</h1>
          <p className="mt-4 text-lg text-slate-600">
            Real conversation flows, exactly as they happen on WhatsApp. Pick your business type
            and read a complete customer conversation — from "hi" to done.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {Object.entries(DEMOS).map(([slug, d]) => (
            <Link key={slug} to={`/demo/${slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-3 text-4xl">{d.icon}</div>
              <h2 className="text-lg font-extrabold text-ink">{d.tag.replace(' demo', '')}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d.sub.replace(' Scroll through the full conversation.', '')}</p>
              <p className="mt-4 text-sm font-bold text-brand-700 group-hover:underline">Watch the conversation →</p>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <CTA large text="Hi! I saw the demos on your website — show me how ProfitJet Pro works for MY business." label="Try it live on WhatsApp" />
        </div>
      </div>
    </section>
  )
}

export function DemoPage() {
  const { slug } = useParams()
  const demo = DEMOS[slug]
  usePageTitle(demo ? demo.tag : 'Demo')
  if (!demo) return <Navigate to="/demo" replace />

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
          <Link to="/demo" className="mb-6 inline-block text-sm font-semibold text-slate-500 hover:text-ink">← All demos</Link>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div className="lg:sticky lg:top-24">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-600">{demo.tag}</p>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink">{demo.title}</h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{demo.sub}</p>
              <ul className="mt-6 space-y-2 text-sm text-slate-600">
                <li>💬 Every message you see is how the AI actually responds</li>
                <li>🟨 Yellow notes show what happens behind the scenes</li>
                <li>📱 The owner manages all of it from the ProfitJet Pro app</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <CTA text={`Hi! I watched the ${demo.tag.replace(' demo', '')} demo — I want this for my business.`} label="I want this — WhatsApp us" />
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {Object.entries(DEMOS).filter(([s]) => s !== slug).map(([s, d]) => (
                  <Link key={s} to={`/demo/${s}`} className="rounded-full border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:border-brand-400 hover:text-brand-700">
                    {d.icon} {d.tag.replace(' demo', '')}
                  </Link>
                ))}
              </div>
            </div>
            <Phone demo={demo} />
          </div>
        </div>
      </section>
    </>
  )
}
