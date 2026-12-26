import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CTA, Section, Card, Check, usePageTitle, wa } from '../ui.jsx'

/**
 * The mockup is the CUSTOMER's phone viewing the business chat, so the
 * customer's messages ("them") sit on the RIGHT in green and the AI/business
 * replies ("me") on the LEFT in white — real WhatsApp layout.
 */
const Bubble = ({ from, children, time }) => (
  <div className={`flex ${from === 'them' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug shadow-sm
      ${from === 'them' ? 'rounded-br-sm bg-[#d9fdd3] text-slate-800' : 'rounded-bl-sm bg-white text-slate-800'}`}>
      {children}
      <span className="ml-2 align-bottom text-[10px] text-slate-400">{time}</span>
    </div>
  </div>
)

/** A photo message bubble (CSS mockup — gradient + emoji stands in for the image). */
const PhotoBubble = ({ from, emoji, gradient, caption, time }) => (
  <div className={`flex ${from === 'them' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[80%] overflow-hidden rounded-2xl shadow-sm ${from === 'them' ? 'rounded-br-sm bg-[#d9fdd3]' : 'rounded-bl-sm bg-white'}`}>
      <div className={`flex h-24 w-52 items-center justify-center bg-gradient-to-br ${gradient} text-4xl`}>{emoji}</div>
      <div className="px-3.5 py-2 text-[13px] leading-snug text-slate-800">
        {caption}
        <span className="ml-2 align-bottom text-[10px] text-slate-400">{time}</span>
      </div>
    </div>
  </div>
)

const Note = ({ children }) => (
  <div className="flex justify-start">
    <div className="rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-[12px] text-slate-500 shadow-sm">{children}</div>
  </div>
)

const CHATS = [
  {
    initials: 'KR', name: 'KR Realty Karaikudi', tag: 'Real estate',
    footer: 'Buyer qualified, property shared & site visit booked by AI',
    body: (
      <>
        <Bubble from="them" time="8:02 PM">2BHK flat venum, budget 45 lakhs, Sekkalai side</Bubble>
        <Bubble from="me" time="8:02 PM">Super choice sir! 🏠 Sekkalai area la unga budget ku oru perfect match irukku:</Bubble>
        <PhotoBubble from="me" emoji="🏠" gradient="from-amber-200 to-orange-300" time="8:03 PM"
          caption={<><strong>Green Park Residency</strong> — 2BHK, 980 sq.ft, ₹42.5 L · East facing · DTCP approved</>} />
        <Bubble from="them" time="8:04 PM">Nalla irukku! Direct ah pakalama?</Bubble>
        <Bubble from="me" time="8:04 PM">Kandippa! Site visit naalai evening 5 PM ku book pannuren. Unga peru & phone number sollunga 😊</Bubble>
      </>
    ),
  },
  {
    initials: 'SV', name: 'Sri Velan Pharmacy', tag: 'Pharmacy',
    footer: 'Order + payment handled 100% by AI — while the owner slept',
    body: (
      <>
        <Bubble from="them" time="11:42 PM">Dolo 650 irukka? Home delivery pannuvingala?</Bubble>
        <Bubble from="me" time="11:42 PM">Irukku sir! Dolo 650 — ₹30 (15 tablets). Gandhipuram area kulla 45 nimisham la delivery pannuvom. Evvalavu strips venum? 😊</Bubble>
        <Bubble from="them" time="11:43 PM">2 strips. Location anuppuren</Bubble>
        <Bubble from="me" time="11:43 PM">Super! Order confirmed — ORD-114 · 2 × Dolo 650 = ₹60. Payment QR anuppuren, screenshot share pannunga 👇</Bubble>
        <Note>✅ <em>Payment verified automatically · Owner notified</em></Note>
      </>
    ),
  },
  {
    initials: 'SD', name: 'Smile Dental Clinic', tag: 'Clinic',
    footer: 'Slot booked & doctor notified — zero calls, zero waiting',
    body: (
      <>
        <Bubble from="them" time="9:14 PM">Teeth cleaning ku appointment venum. Naalaikku free ah?</Bubble>
        <Bubble from="me" time="9:14 PM">Vanakkam! 🦷 Teeth cleaning — ₹800, 30 nimisham. Naalaikku free slots: 11:00 AM, 4:30 PM, 6:00 PM. Ethu convenient?</Bubble>
        <Bubble from="them" time="9:15 PM">6 PM ok. Peru Ramesh</Bubble>
        <Bubble from="me" time="9:15 PM">Booked! ✅ Ramesh — naalai 6:00 PM with Dr. Priya. Clinic address & reminder anuppuvom. Vera edhavadhu doubt irukka?</Bubble>
        <Note>📅 <em>Appointment saved · Doctor's app updated</em></Note>
      </>
    ),
  },
  {
    initials: 'AM', name: 'Amman Super Market', tag: 'Super market',
    footer: 'Grocery list converted to a paid order in one chat',
    body: (
      <>
        <Bubble from="them" time="7:20 AM">Rice 5kg, thovaram paruppu 1kg, sugar 2kg — delivery pannunga</Bubble>
        <Bubble from="me" time="7:20 AM">Good morning! 🛒 Ponni rice 5kg ₹340 + toor dal 1kg ₹145 + sugar 2kg ₹90 = <strong>₹575</strong>. Address confirm pannunga, 1 hour la delivery!</Bubble>
        <Bubble from="them" time="7:21 AM">Burma colony, 3rd street. GPay ah?</Bubble>
        <Bubble from="me" time="7:21 AM">Yes! Payment QR anuppuren — ORD-231. Screenshot share pannunga, bill um vandhurum 👍</Bubble>
        <Note>✅ <em>Paid · Packing list sent to store staff</em></Note>
      </>
    ),
  },
  {
    initials: 'GA', name: 'GlobalPath Abroad Studies', tag: 'Study abroad',
    footer: 'Lead qualified & counselling call booked automatically',
    body: (
      <>
        <Bubble from="them" time="10:05 PM">Canada la MS panna interest. Process enna?</Bubble>
        <Bubble from="me" time="10:05 PM">Great choice! 🇨🇦 Konjam details sollunga: UG degree & percentage? IELTS ezhudhirukingala?</Bubble>
        <Bubble from="them" time="10:06 PM">B.E. Mech, 72%. IELTS innum illa</Bubble>
        <Bubble from="me" time="10:06 PM">Super, 72% ku nalla university options irukku! IELTS coaching um naanga arrange pannuvom. Free counselling call naalai 11 AM ok va? Senior counsellor Priya mam pesuvanga 😊</Bubble>
        <Note>👤 <em>Lead saved: Canada · MS · Mech · IELTS needed</em></Note>
      </>
    ),
  },
  {
    initials: 'DH', name: 'DreamHome Interiors', tag: 'Interior design',
    footer: 'Requirement captured with budget — design visit scheduled',
    body: (
      <>
        <Bubble from="them" time="6:40 PM">2BHK flat ku full interior estimate venum</Bubble>
        <Bubble from="me" time="6:40 PM">Vanakkam! 🛋️ Unga flat size (sq.ft) & area sollunga. Modular kitchen + wardrobes + false ceiling ellam venuma?</Bubble>
        <Bubble from="them" time="6:41 PM">950 sqft, Karaikudi. Kitchen + hall TV unit mukkiyam. Budget 4-5 lakhs</Bubble>
        <Bubble from="me" time="6:42 PM">Perfect range! Andha budget la premium finish kudukalam. Free design consultation + 3D preview ku Saturday 11 AM ok va? Site visit um free 😊</Bubble>
        <Note>👤 <em>Lead: 950 sqft · Kitchen + TV unit · ₹4–5 L</em></Note>
      </>
    ),
  },
  {
    initials: 'SP', name: 'SunPower Solar Solutions', tag: 'Solar installation',
    footer: 'Subsidy doubt cleared & site inspection booked at night',
    body: (
      <>
        <Bubble from="them" time="9:50 PM">Veetuku solar podanum. Subsidy kedaikuma? Cost evvalavu?</Bubble>
        <Bubble from="me" time="9:50 PM">Sir, 3kW residential system ku PM Surya Ghar subsidy varaikkum kedaikum! ☀️ Monthly EB bill evvalavu varudhu?</Bubble>
        <Bubble from="them" time="9:51 PM">3000-3500 varudhu</Bubble>
        <Bubble from="me" time="9:51 PM">Appo 3kW correct fit — bill 90% varaikkum kammi aagum, 4-5 varusham la full return! Free roof inspection ku engineer eppo varalam — naalai or Sunday?</Bubble>
        <Note>👤 <em>Lead: 3kW · EB ₹3.5k/mo · Inspection requested</em></Note>
      </>
    ),
  },
  {
    initials: 'RW', name: 'RideWheels Used Cars & Bikes', tag: 'Used vehicles',
    footer: 'Stock shared with photos & test drive booked by AI',
    body: (
      <>
        <Bubble from="them" time="8:30 PM">1 lakh budget la nalla condition bike irukka?</Bubble>
        <Bubble from="me" time="8:30 PM">Irukku sir! 🏍️ Unga budget la top pick:</Bubble>
        <PhotoBubble from="me" emoji="🏍️" gradient="from-sky-200 to-blue-300" time="8:31 PM"
          caption={<><strong>Classic 350 (2022)</strong> — 18,400 km · Single owner · ₹98,000 · Insurance valid</>} />
        <Bubble from="them" time="8:32 PM">Test ride pannalama?</Bubble>
        <Bubble from="me" time="8:32 PM">Sure! Naalai 10 AM – 7 PM la eppo venum na vaanga. Unga peru sollunga, bike ready pannirukirom 😊</Bubble>
      </>
    ),
  },
  {
    initials: 'HT', name: 'HolidayTrails Tours', tag: 'Travel agency',
    footer: 'Package matched to budget — booking call scheduled',
    body: (
      <>
        <Bubble from="them" time="10:15 PM">Family trip — Kodaikanal 2 nights, 4 members. Package irukka?</Bubble>
        <Bubble from="me" time="10:15 PM">Super choice! 🏔️ 2N/3D Kodaikanal family package — hotel + cab + sightseeing + breakfast. Travel date eppo plan panreenga?</Bubble>
        <Bubble from="them" time="10:16 PM">Next month 15th. Budget per head evvalavu aagum?</Bubble>
        <Bubble from="me" time="10:16 PM">Andha season ku nalla rates kedaikum! Exact quote ku naalai kaalai team call pannattuma? 10 nimisham la full itinerary + price sollituvanga 😊</Bubble>
        <Note>👤 <em>Lead: Kodaikanal · 4 pax · 15th next month</em></Note>
      </>
    ),
  },
  {
    initials: 'IF', name: 'IronFit Premium Gym', tag: 'Premium gym',
    footer: 'Free trial booked — membership pitch happens in person',
    body: (
      <>
        <Bubble from="them" time="6:05 AM">Membership plans enna? Morning batch timing?</Bubble>
        <Bubble from="me" time="6:05 AM">Good morning! 💪 Morning batch 5 AM – 10 AM, personal trainer + diet plan included. Weight loss ah, muscle gain ah — unga goal enna?</Bubble>
        <Bubble from="them" time="6:06 AM">Weight loss. 3 month plan irukka?</Bubble>
        <Bubble from="me" time="6:06 AM">Irukku! Weight-loss program la trainer + diet chart + weekly tracking. First <strong>free trial session</strong> naalai 6:30 AM ku book pannattuma? Neenga paathutu decide pannunga 😊</Bubble>
        <Note>📅 <em>Trial booked · Trainer assigned</em></Note>
      </>
    ),
  },
  {
    initials: 'TC', name: 'Trendy Collections', tag: 'WhatsApp seller',
    footer: 'Catalog shared, order placed & paid — pure WhatsApp commerce',
    body: (
      <>
        <Bubble from="them" time="9:28 PM">Insta la paatha blue saree innum stock irukka?</Bubble>
        <Bubble from="me" time="9:28 PM">Irukku ma! 😍 Idhu dhaan:</Bubble>
        <PhotoBubble from="me" emoji="🥻" gradient="from-indigo-200 to-violet-300" time="9:28 PM"
          caption={<><strong>Soft silk saree — Royal Blue</strong> · ₹1,499 · Free shipping today</>} />
        <Bubble from="them" time="9:29 PM">Semma! Order panren. COD ah?</Bubble>
        <Bubble from="me" time="9:29 PM">Online payment ku 5% off ma — ₹1,424 dhaan! QR anuppuren, address um sollunga 📦 ORD-88 confirm!</Bubble>
      </>
    ),
  },
  {
    initials: 'GB', name: 'Glow & Grace Beauty Studio', tag: 'Salon & beauty',
    footer: 'Bridal enquiry converted to a confirmed booking',
    body: (
      <>
        <Bubble from="them" time="8:45 PM">Bridal makeup package details venum. March 2nd wedding</Bubble>
        <Bubble from="me" time="8:45 PM">Congratulations! 👰✨ Bridal packages: Classic, Premium (HD makeup + saree draping + hairstyle), Luxury (airbrush + trial included). Trial session venuma?</Bubble>
        <Bubble from="them" time="8:46 PM">Premium. Trial eppo varalam?</Bubble>
        <Bubble from="me" time="8:46 PM">Premium super choice! Trial ku indha Sunday 11 AM free irukku — book pannattuma? March 2nd date um ippove block pannirukiren 💄</Bubble>
        <Note>📅 <em>Trial booked · Wedding date blocked</em></Note>
      </>
    ),
  },
]

export default function Home() {
  usePageTitle('')
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setSlide((s) => (s + 1) % CHATS.length), 7000)
    return () => clearInterval(t)
  }, [paused])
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
              <Link to="/whatsapp/how-it-works" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
                See how it works →
              </Link>
            </div>
            <p className="mt-6 text-sm text-emerald-100">
              ✓ Official WhatsApp Business API &nbsp; ✓ Done-for-you setup &nbsp; ✓ No technical knowledge needed
            </p>
          </div>

          {/* Chat mockup — auto-sliding across industries; pauses while hovered or touched */}
          <div
            className="mx-auto w-full max-w-sm"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onTouchCancel={() => setPaused(false)}
          >
            <div className="overflow-hidden rounded-3xl border-8 border-slate-900 bg-[#efeae2] shadow-2xl">
              <div className="flex items-center gap-3 bg-brand-800 px-4 py-3 text-white">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold">{CHATS[slide].initials}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{CHATS[slide].name}</p>
                  <p className="text-[11px] text-emerald-200">online</p>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">{CHATS[slide].tag}</span>
              </div>

              <div className="overflow-hidden">
                <div className="flex transition-transform duration-700 ease-in-out"
                     style={{ transform: `translateX(-${slide * 100}%)` }}>
                  {CHATS.map((c) => (
                    <div key={c.name} className="w-full shrink-0 space-y-2.5 px-3 py-4" style={{ minHeight: 320 }}>
                      {c.body}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#f0f2f5] px-4 py-2.5 text-center text-[11px] text-slate-400">
                {CHATS[slide].footer}
              </div>
            </div>

            {/* Dots */}
            <div className="mt-4 flex justify-center gap-2">
              {CHATS.map((c, i) => (
                <button key={c.name} onClick={() => setSlide(i)} aria-label={`Show ${c.name} conversation`}
                  className={`h-2.5 rounded-full transition-all ${i === slide ? 'w-7 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'}`} />
              ))}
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
          <Link to="/whatsapp/features" className="font-semibold text-brand-700 underline-offset-4 hover:underline">Explore all features →</Link>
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
