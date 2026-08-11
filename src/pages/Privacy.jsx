import { LegalPage, usePageTitle } from '../ui.jsx'

export default function Privacy() {
  usePageTitle('Privacy Policy')
  return (
    <LegalPage title="Privacy Policy" updated="11 August 2026">
      <p><strong>AdBrainz Technologies</strong> ("we", "us"), Karaikudi, Tamil Nadu, India, operates the ProfitJet Pro platform and profitjetpro.com. This policy explains what data we collect and how we use it.</p>

      <h2>1. Data We Collect</h2>
      <p><strong>From subscribing businesses:</strong> business name, owner and team names, contact details, login credentials (passwords stored hashed), business content you provide (products, services, prices, knowledge base, templates), and billing records.</p>
      <p><strong>From WhatsApp conversations:</strong> messages, media and contact numbers exchanged between a subscribing business and its customers are processed and stored so the business can operate its inbox, AI assistant, leads, orders and appointments. This data belongs to the subscribing business; we process it on their behalf.</p>
      <p><strong>From website visitors:</strong> basic technical data (IP, browser type) via standard server logs, and anonymous usage statistics via Google Analytics (pages visited, approximate location, device type) to understand how the site is used. We do not run third-party advertising trackers on this site.</p>

      <h2>2. How We Use Data</h2>
      <p>To provide and improve the Services: routing and storing messages, generating AI replies, sending notifications, producing analytics for the business, billing, support and fraud prevention. We do not sell personal data. We do not use one business's private data to serve another business.</p>

      <h2>3. AI Processing</h2>
      <p>To generate automatic replies and verify payment screenshots, relevant conversation content is processed by third-party AI providers (such as OpenAI) under their API data-usage terms, which do not permit training on this data. Only what is needed to answer is shared.</p>

      <h2>4. Third Parties We Rely On</h2>
      <p>Meta Platforms (WhatsApp Business Cloud API — message delivery), AI model providers (reply generation), payment gateways (subscription billing), and hosting/infrastructure providers. Each processes data only to perform its function.</p>

      <h2>5. Storage & Security</h2>
      <p>Data is stored on secured servers with encryption in transit (HTTPS/TLS). Access tokens and passwords are stored encrypted or hashed. Access is restricted to authorized personnel for support and operations.</p>

      <h2>6. Retention</h2>
      <p>Business and conversation data are retained while the subscription is active. After termination, data is deleted or anonymized within 90 days, except records we must keep by law (e.g., billing records).</p>

      <h2>7. Your Rights</h2>
      <p>Businesses may access, correct or export their data, and request deletion, by contacting us. End customers of a business should direct requests to that business (the data controller of their conversation); we assist the business in fulfilling them.</p>

      <h2>8. Contact</h2>
      <p>For privacy matters: AdBrainz Technologies, Karaikudi, Sivaganga District, Tamil Nadu 630002, India — WhatsApp +91 72006 02721.</p>

      <h2>9. Changes</h2>
      <p>We may update this policy; the "Last updated" date reflects the current version. Material changes will be notified to subscribing businesses.</p>
    </LegalPage>
  )
}
