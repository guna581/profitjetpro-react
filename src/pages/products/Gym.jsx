import ProductPage from './ProductPage.jsx'
import { productByKey } from '../../products.js'

export default function Gym() {
  return (
    <ProductPage
      product={productByKey('gym')}
      badge="Gym & fitness studio management"
      headline={<>Members renew on time. Your gym runs from <span className="text-amber-100">one screen.</span></>}
      intro="ProfitJet Gym handles memberships, GST invoices, attendance, trainers, payroll and expenses — and sends WhatsApp reminders with pay-to-renew links so your members pay before they lapse. Built for single gyms and multi-branch chains alike."
      ctaText="Hi! I run a gym and want a demo of ProfitJet Gym software."
      ctaLabel="Book a free demo"
      problem={{
        title: 'Renewals are where gyms lose money',
        sub: 'Most gyms do not lose members to competitors. They lose them to silence — nobody reminded them, nobody followed up.',
        cards: [
          { icon: '📆', title: 'Expiries go unnoticed', body: 'Memberships lapse quietly. By the time the front desk notices, the member has stopped coming.' },
          { icon: '📒', title: 'Registers and spreadsheets', body: 'Member details, payments and attendance scattered across notebooks, Excel and WhatsApp chats.' },
          { icon: '💸', title: 'Cash leaks', body: 'Partial payments, unrecorded discounts and unpaid dues that nobody can see at the end of the month.' },
        ],
      }}
      features={{
        title: 'Everything a modern gym needs',
        sub: 'From the first enquiry to the hundredth renewal.',
        cards: [
          { icon: '👥', title: 'Members & plans', body: 'Member profiles with photo (captured on any phone via QR), plans with durations and freezes, bulk import from Excel.' },
          { icon: '🧾', title: 'GST billing & payments', body: 'Invoices with GST, partial payments, dues tracking and PDF invoices your members can open from a link.' },
          { icon: '💬', title: 'WhatsApp renewal reminders', body: 'Automatic reminders before expiry, on expiry and after — with a pay-to-renew link. One-tap mode or fully automatic.' },
          { icon: '🔗', title: 'Online payment links', body: 'Cashfree and Razorpay payment links. The member pays on their phone and the renewal is recorded instantly.' },
          { icon: '🕒', title: 'Attendance & check-in', body: 'Check-in rules per plan, daily footfall, inactive-member alerts so you can win them back before they quit.' },
          { icon: '🏋️', title: 'Trainers, classes & training plans', body: 'Personal-training enrollments, group classes and workout plans assigned to members.' },
          { icon: '💰', title: 'Payroll & expenses', body: 'Staff salaries, commissions and every expense recorded, so profit is a number, not a guess.' },
          { icon: '🏢', title: 'Multi-branch with roles', body: 'Owner, branch manager, front desk, trainer — each sees exactly what they need. Switch branches in a click.' },
          { icon: '📊', title: 'Reports that matter', body: 'Collections, dues, renewals, attendance, expiring-this-week — on the dashboard every morning.' },
        ],
      }}
      steps={{
        title: 'Up and running in a day',
        items: [
          { title: 'We set up your gym', body: 'Branches, plans, staff roles and your GST details configured for you.' },
          { title: 'Import your members', body: 'Upload your existing Excel or register. Photos can be added later from any phone.' },
          { title: 'Switch on reminders', body: 'Choose one-tap WhatsApp or fully automatic messages with payment links.' },
          { title: 'Run the gym', body: 'Front desk bills and checks in, trainers manage plans, you watch the dashboard.' },
        ],
      }}
      who={{
        title: 'Built for gyms of every size',
        left: ['Single-location gyms and fitness studios', 'Multi-branch gym chains', 'CrossFit, yoga and dance studios with memberships'],
        right: ['Gyms with personal-training programs', 'Owners who want daily numbers on their phone', 'Front-desk teams tired of registers and Excel'],
      }}
      faq={[
        { q: 'Do my members need to install anything?', a: 'No. Reminders arrive on their WhatsApp and payment links open in the browser. Only your staff use the software.' },
        { q: 'Does it work with my existing payment gateway?', a: 'Payment links work with Cashfree and Razorpay accounts in your own name — the money goes directly to you.' },
        { q: 'Can I use it on my phone?', a: 'Yes. The dashboard is fully mobile-friendly, and member photos are taken with any phone camera.' },
        { q: 'What does it cost?', a: 'A simple subscription per gym, with setup included. Message us on WhatsApp for the current plans.' },
      ]}
    />
  )
}
