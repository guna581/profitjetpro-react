import { useState } from 'react'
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
    title: 'Watch the AI qualify a buyer — in the customer\'s own language',
    sub: 'A buyer enquires the way real customers do. The AI answers every question, shares photos only when asked, and casually collects the name, property type, budget, area, interested property and site-visit plan — without ever feeling like a form. Switch the language to see the same conversation in Tanglish, Tamil or English.',
    langs: { tanglish: 'Tanglish', tamil: 'தமிழ்', english: 'English' },
    variants: {
      tanglish: [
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
      tamil: [
        { t: 'text', from: 'c', body: 'வணக்கம், வீடு வாங்கலாம்னு பாக்குறேன். காரைக்குடியில என்ன options இருக்கு?' },
        { t: 'text', from: 'ai', body: 'வணக்கம் சார்! 😊 கண்டிப்பா ஹெல்ப் பண்றேன். நீங்க independent வீடா, இல்ல flat ஆ plot ஆ பாக்குறீங்க?' },
        { t: 'text', from: 'c', body: 'Independent வீடு தான் வேணும்' },
        { t: 'text', from: 'ai', body: 'சூப்பர் சார்! Budget approximate-ஆ எவ்வளவு வச்சிருக்கீங்க? அது தெரிஞ்சா சரியா match பண்ணி காட்ட முடியும்.' },
        { t: 'text', from: 'c', body: '60 லட்சம் வரைக்கும் போகலாம்' },
        { t: 'text', from: 'ai', body: 'நல்ல budget சார் 👍 எந்த ஏரியாவுல வேணும்? செக்காலை, கலணிவாசல், முத்துப்பட்டினம் பக்கம் இப்போ நல்ல properties இருக்கு.' },
        { t: 'text', from: 'c', body: 'செக்காலை பக்கம் நல்லாருக்கும். ஸ்கூல் பக்கத்துல இருந்தா இன்னும் நல்லது' },
        { t: 'text', from: 'ai', body: 'செக்காலையில உங்க budget-க்கு ரெண்டு செம்ம options இருக்கு சார் — ரெண்டுமே நல்ல ஸ்கூல்களுக்கு 5 நிமிஷ தூரம் தான். Photos அனுப்பட்டுமா?' },
        { t: 'text', from: 'c', body: 'ஆமா, அனுப்புங்க' },
        { t: 'photo', src: '/demo/house1.jpg', caption: 'Green Park Villa — 3BHK · 1,650 sq.ft · ₹58 L · East facing · DTCP approved' },
        { t: 'photo', src: '/demo/house2.jpg', caption: 'Lakeview House — 3BHK · 1,500 sq.ft · ₹55 L · Corner plot' },
        { t: 'text', from: 'c', body: 'First வீடு செம்மயா இருக்கு! பட்டா clear-ஆ? Loan கிடைக்குமா?' },
        { t: 'text', from: 'ai', body: 'Green Park Villa நல்ல choice சார்! ✅ பட்டா clear, documents எல்லாம் ready. Bank loan-க்கு நாங்க full-ஆ assist பண்ணுவோம் — SBI & Canara-ல நல்ல rates கிடைக்கும். இன்னொரு plus — east facing, வாஸ்து படி ரொம்ப நல்லது 😊' },
        { t: 'text', from: 'c', body: 'சரி, direct-ஆ பாக்கணும். எப்போ வரலாம்?' },
        { t: 'text', from: 'ai', body: 'கண்டிப்பா சார்! Site visit-க்கு சனிக்கிழமை 10:30 AM இல்ல ஞாயிறு 11:00 AM — எது convenient? உங்க பேரும் சொல்லுங்க, visit arrange பண்றேன்.' },
        { t: 'text', from: 'c', body: 'சனிக்கிழமை ok. என் பேரு ரமேஷ். ஒரு 2 மாசத்துக்குள்ள வாங்கிடணும்னு plan' },
        { t: 'text', from: 'ai', body: 'செம்ம ரமேஷ் சார்! ✅\n\n🏠 Green Park Villa\n📅 சனிக்கிழமை, 10:30 AM\n\nவெள்ளிக்கிழமை location & directions அனுப்புறேன். நம்ம agent சுரேஷ் அங்கயே உங்கள meet பண்ணுவாரு. பாத்துட்டு decide பண்ணுங்க, pressure இல்ல 😊' },
        { t: 'note', body: '👤 Lead captured LD-45: Ramesh · Independent house · ₹60 L · Sekkalai (near schools) · Interested: Green Park Villa · Site visit: Saturday 10:30 AM' },
        { t: 'note', body: '🔥 AI graded: Serious Buyer (88/100) — "Clear budget, 2-month timeline, site visit booked"' },
        { t: 'note', body: '🔔 Owner\'s phone: "New Serious Buyer — Ramesh, ₹60 L. Call today."' },
        { t: 'text', from: 'c', body: 'நன்றி! சனிக்கிழமை பாக்கலாம் 👍' },
        { t: 'text', from: 'ai', body: 'நன்றி சார்! அதுக்குள்ள property பத்தி எதாவது doubt இருந்தா, எப்போ வேணும்னாலும் message பண்ணுங்க 😊' },
      ],
      english: [
        { t: 'text', from: 'c', body: 'Hi, I\'m looking to buy a house. What options do you have in Karaikudi?' },
        { t: 'text', from: 'ai', body: 'Welcome! 😊 Happy to help. Are you looking for an independent house, a flat, or a plot?' },
        { t: 'text', from: 'c', body: 'An independent house.' },
        { t: 'text', from: 'ai', body: 'Great! What\'s your approximate budget? That helps me show you the right matches.' },
        { t: 'text', from: 'c', body: 'I can go up to 60 lakhs.' },
        { t: 'text', from: 'ai', body: 'Good budget 👍 Which area do you prefer? We have excellent properties in Sekkalai, Kalanivasal and Muthupattinam right now.' },
        { t: 'text', from: 'c', body: 'Sekkalai side would be nice. Even better if it\'s near a school.' },
        { t: 'text', from: 'ai', body: 'Perfect — we have two excellent options in Sekkalai within your budget, both just 5 minutes from good schools. Shall I send photos?' },
        { t: 'text', from: 'c', body: 'Yes, please send them.' },
        { t: 'photo', src: '/demo/house1.jpg', caption: 'Green Park Villa — 3BHK · 1,650 sq.ft · ₹58 L · East facing · DTCP approved' },
        { t: 'photo', src: '/demo/house2.jpg', caption: 'Lakeview House — 3BHK · 1,500 sq.ft · ₹55 L · Corner plot' },
        { t: 'text', from: 'c', body: 'The first house looks beautiful! Is the patta clear? Can I get a loan?' },
        { t: 'text', from: 'ai', body: 'Great choice! ✅ Green Park Villa has clear patta and all documents ready. We fully assist with bank loans — good rates available at SBI & Canara. One more plus: it\'s east facing, excellent as per vaastu 😊' },
        { t: 'text', from: 'c', body: 'Okay, I\'d like to see it in person. When can I come?' },
        { t: 'text', from: 'ai', body: 'Of course! For the site visit — Saturday 10:30 AM or Sunday 11:00 AM, which is convenient? And may I have your name to arrange the visit?' },
        { t: 'text', from: 'c', body: 'Saturday works. I\'m Ramesh. Planning to buy within 2 months.' },
        { t: 'text', from: 'ai', body: 'Excellent, Ramesh! ✅\n\n🏠 Green Park Villa\n📅 Saturday, 10:30 AM\n\nI\'ll send the location and directions on Friday. Our agent Suresh will meet you there. Take your time and decide — no pressure 😊' },
        { t: 'note', body: '👤 Lead captured LD-45: Ramesh · Independent house · ₹60 L · Sekkalai (near schools) · Interested: Green Park Villa · Site visit: Saturday 10:30 AM' },
        { t: 'note', body: '🔥 AI graded: Serious Buyer (88/100) — "Clear budget, 2-month timeline, site visit booked"' },
        { t: 'note', body: '🔔 Owner\'s phone: "New Serious Buyer — Ramesh, ₹60 L. Call today."' },
        { t: 'text', from: 'c', body: 'Thank you! See you Saturday 👍' },
        { t: 'text', from: 'ai', body: 'Thank you! If you have any questions about the property before then, message me anytime 😊' },
      ],
    },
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

function Phone({ demo, messages }) {
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="overflow-hidden rounded-3xl border-[6px] border-slate-900 shadow-2xl sm:border-8">
        <div className="flex items-center gap-3 bg-brand-800 px-4 py-3 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">{demo.initials}</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{demo.name}</p>
            <p className="text-[11px] text-emerald-200">online · replies in seconds</p>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">AI</span>
        </div>
        <div className="h-[480px] space-y-2.5 overflow-y-auto bg-[#efeae2] px-3 py-4 sm:h-[560px]">
          {messages.map((m, i) => {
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
  const [lang, setLang] = useState('tanglish')
  usePageTitle(demo ? demo.tag : 'Demo')
  if (!demo) return <Navigate to="/demo" replace />

  const messages = demo.variants ? (demo.variants[lang] || demo.variants.tanglish) : demo.messages

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-14">
        <Link to="/demo" className="mb-5 inline-block text-sm font-semibold text-slate-500 hover:text-ink">← All demos</Link>

        {/* Title — full width, always first */}
        <div className="max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-600">{demo.tag}</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{demo.title}</h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{demo.sub}</p>
        </div>

        {/* Language switcher (demos that have variants) */}
        {demo.langs && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Chat language:</span>
            {Object.entries(demo.langs).map(([key, label]) => (
              <button key={key} onClick={() => setLang(key)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition
                  ${lang === key ? 'bg-brand-600 text-white shadow' : 'border border-slate-200 text-slate-600 hover:border-brand-400 hover:text-brand-700'}`}>
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Mobile: phone right after the title. Desktop: info left (sticky), phone right. */}
        <div className="mt-7 grid items-start gap-8 sm:mt-10 lg:grid-cols-2 lg:gap-10">
          <div className="order-1 lg:order-2">
            <Phone demo={demo} messages={messages} />
          </div>
          <div className="order-2 lg:order-1 lg:sticky lg:top-24">
            <ul className="space-y-2 text-sm text-slate-600">
              <li>💬 Every message you see is how the AI actually responds</li>
              <li>🟨 Yellow notes show what happens behind the scenes</li>
              <li>📱 The owner manages all of it from the ProfitJet Pro app</li>
            </ul>
            <div className="mt-6">
              <CTA text={`Hi! I watched the ${demo.tag.replace(' demo', '')} demo — I want this for my business.`} label="I want this — WhatsApp us" />
            </div>
            <p className="mb-2 mt-8 text-xs font-semibold uppercase tracking-wide text-slate-400">More demos</p>
            <div className="flex flex-wrap gap-2 text-xs">
              {Object.entries(DEMOS).filter(([s]) => s !== slug).map(([s, d]) => (
                <Link key={s} to={`/demo/${s}`} className="rounded-full border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:border-brand-400 hover:text-brand-700">
                  {d.icon} {d.tag.replace(' demo', '')}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
