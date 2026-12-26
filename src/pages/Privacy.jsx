import { LegalPage, usePageTitle, SUPPORT_EMAIL } from '../ui.jsx'
import { PRODUCTS } from '../products.js'

export default function Privacy() {
  usePageTitle('Privacy Policy')
  return (
    <LegalPage title="Privacy Policy" updated="26 December 2026">
      <p><strong>AdBrainz Technologies</strong> ("we", "us"), Karaikudi, Tamil Nadu, India, operates the ProfitJet Pro family of products, the website profitjetpro.com and all of its subdomains, and the related mobile applications. This single policy applies to every ProfitJet Pro product: {PRODUCTS.map((p, i) => <span key={p.key}>{i > 0 && ', '}{p.name}</span>)}, and any product we add in future. It explains what data we collect and how we use it.</p>

      <h2>1. Data We Collect</h2>
      <p><strong>From subscribing businesses:</strong> business name, owner and team names, contact details, login credentials (passwords stored hashed), business content you provide (products, services, prices, properties, membership plans, knowledge base, message templates, call scripts) and billing records.</p>
      <p><strong>From WhatsApp conversations:</strong> messages, media and contact numbers exchanged between a subscribing business and its customers are processed and stored so the business can operate its inbox, AI assistant, leads, orders, appointments, reminders and buyer pipeline. This data belongs to the subscribing business; we process it on their behalf.</p>
      <p><strong>From voice calls (ProfitJet Voice Agent):</strong> caller phone numbers, call audio, transcripts, AI-generated summaries and captured details (such as name and requirement). Call audio is processed in real time to run the conversation and may be stored as a recording for the business to review, according to that business's settings.</p>
      <p><strong>From gym and real-estate software:</strong> member and buyer records entered or imported by the business — names, phone numbers, photos, membership and payment history, attendance, property requirements, site-visit and deal records.</p>
      <p><strong>From website visitors:</strong> basic technical data (IP, browser type) via standard server logs, and anonymous usage statistics via Google Analytics (pages visited, approximate location, device type) to understand how the site is used. We do not run third-party advertising trackers on this site.</p>

      <h2>2. How We Use Data</h2>
      <p>To provide and improve the Services: routing and storing messages and calls, generating AI replies, scoring and matching, sending reminders and notifications, producing analytics for the business, billing, support and fraud prevention. We do not sell personal data. We do not use one business's private data to serve another business.</p>

      <h2>3. AI Processing</h2>
      <p>To generate automatic replies and voice conversations, transcribe audio, analyse chats and verify payment screenshots, relevant content is processed by third-party AI providers (such as OpenAI and Sarvam AI) under their API data-usage terms, which do not permit training on this data. Only what is needed for the task is shared.</p>

      <h2>4. Third Parties We Rely On</h2>
      <p>Meta Platforms (WhatsApp Business Cloud API — message delivery), telephony and SMS carriers (call connectivity, OTPs and DLT-registered SMS), AI model providers (reply, voice and analysis generation), payment gateways (subscription billing, and payment links generated on behalf of a business through its own gateway account), Google Analytics (website usage) and hosting/infrastructure providers. Each processes data only to perform its function.</p>

      <h2>5. Storage & Security</h2>
      <p>Data is stored on secured servers in India or with reputable cloud providers, with encryption in transit (HTTPS/TLS). Access tokens, API keys and passwords are stored encrypted or hashed. Access is restricted to authorised personnel for support and operations, and every product is tenant-isolated so one business cannot see another's data.</p>

      <h2>6. Retention</h2>
      <p>Business and customer data are retained while the subscription is active. After termination, data is deleted or anonymised within 90 days, except records we must keep by law (e.g., billing records). Call recordings follow the retention period configured by the business.</p>

      <h2>7. Your Rights</h2>
      <p>Businesses may access, correct or export their data, and request deletion, by contacting us. End customers, callers, members and buyers of a business should direct requests to that business (the data controller of their records); we assist the business in fulfilling them. Anyone may stop receiving messages from a business by replying STOP, and the business is required to honour it.</p>

      <h2>8. Children</h2>
      <p>The Services are intended for businesses and are not directed at children under 18. We do not knowingly collect data from children except as entered by a business about its own customers or members, where the business is responsible for obtaining appropriate consent.</p>

      <h2>9. Contact</h2>
      <p>For privacy matters: AdBrainz Technologies, 02/3134, Sarmajeeth Complex, Near C.K. Mahal, Navarathna Nagar, Burma Colony, Kalanivasal, Karaikudi, Sivaganga District, Tamil Nadu 630002, India — email {SUPPORT_EMAIL}, WhatsApp +91 72006 02721.</p>

      <h2>10. Changes</h2>
      <p>We may update this policy; the "Last updated" date reflects the current version. Material changes will be notified to subscribing businesses. The current version is always available at profitjetpro.com/privacy and applies to all ProfitJet Pro products and subdomains.</p>
    </LegalPage>
  )
}
