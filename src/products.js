/**
 * The ProfitJet Pro product family. One source of truth for the hub homepage,
 * the header menu, the footer and the legal pages.
 *
 * `path`  — the overview page on profitjetpro.com
 * `app`   — where the product itself runs (login / customer app), if public
 * `tone`  — Tailwind classes that give each product its own accent
 */
export const PRODUCTS = [
  {
    key: 'whatsapp',
    name: 'ProfitJet WhatsApp AI Assistant',
    short: 'WhatsApp AI Assistant',
    tagline: 'Your WhatsApp number, answering customers 24/7',
    desc: 'A trained AI employee on your WhatsApp Business number — replies in Tamil, English and Tanglish, captures leads, books appointments, takes orders and collects UPI payments.',
    icon: '💬',
    path: '/whatsapp',
    app: 'https://whatsapp.profitjetpro.com',
    appLabel: 'Customer login',
    status: 'live',
    tone: {
      bg: 'bg-brand-50', text: 'text-brand-700', ring: 'hover:border-brand-400',
      gradient: 'from-brand-700 to-emerald-600',
    },
    points: ['Tamil / English / Tanglish replies', 'Leads, bookings, orders & UPI payments', 'Team inbox + Android app'],
  },
  {
    key: 'voice',
    name: 'ProfitJet Voice Agent',
    short: 'AI Voice Agent',
    tagline: 'An AI that answers and makes your business calls',
    desc: 'Inbound and outbound AI calling in Tamil, English and Tanglish — answers every call, qualifies the caller, books the appointment and follows up. Add the voice widget to your website too.',
    icon: '📞',
    path: '/voice',
    app: 'https://voice.profitjetpro.com',
    appLabel: 'Customer login',
    status: 'live',
    tone: {
      bg: 'bg-violet-50', text: 'text-violet-700', ring: 'hover:border-violet-400',
      gradient: 'from-violet-700 to-indigo-600',
    },
    points: ['Inbound & outbound calls, 24/7', 'Natural Tamil, English & Tanglish voices', 'Optional talking widget for your website'],
  },
  {
    key: 'gym',
    name: 'ProfitJet Gym',
    short: 'Gym Software',
    tagline: 'Run your gym from one screen',
    desc: 'Members, plans, invoices with GST, attendance, trainers, payroll and expenses — with WhatsApp renewal reminders and pay-to-renew links that bring the money in on time.',
    icon: '🏋️',
    path: '/gym',
    app: 'https://gym-software.profitjetpro.com',
    appLabel: 'Customer login',
    status: 'live',
    tone: {
      bg: 'bg-orange-50', text: 'text-orange-700', ring: 'hover:border-orange-400',
      gradient: 'from-orange-600 to-amber-500',
    },
    points: ['Memberships, billing & attendance', 'WhatsApp renewal reminders + payment links', 'Multi-branch, roles for every staff member'],
  },
  {
    key: 'real-estate',
    name: 'ProfitJet Real Estate',
    short: 'Real Estate Software',
    tagline: 'Turn enquiries into site-visit-ready buyers',
    desc: 'Built for real-estate sales teams: every WhatsApp enquiry is qualified by AI, scored, matched to the right properties and moved to a site visit — with a full deal pipeline and marketing analytics behind it.',
    icon: '🏠',
    path: '/real-estate',
    app: 'https://real-estate.profitjetpro.com',
    appLabel: 'Customer login',
    status: 'live',
    tone: {
      bg: 'bg-sky-50', text: 'text-sky-700', ring: 'hover:border-sky-400',
      gradient: 'from-sky-700 to-blue-600',
    },
    points: ['AI buyer qualification & intent scoring', 'Property matching with photos in chat', 'Site visits, deals & funnel reports'],
  },
]

export const productByKey = (key) => PRODUCTS.find((p) => p.key === key)
