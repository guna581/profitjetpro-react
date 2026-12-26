import { LegalPage, usePageTitle, SUPPORT_EMAIL } from '../ui.jsx'
import { PRODUCTS } from '../products.js'

export default function Terms() {
  usePageTitle('Terms & Conditions')
  return (
    <LegalPage title="Terms & Conditions" updated="26 December 2026">
      <p>These Terms & Conditions ("Terms") govern the use of the ProfitJet Pro family of products, the website profitjetpro.com and all of its subdomains, related mobile applications, APIs and services (together, the "Services") provided by <strong>AdBrainz Technologies</strong>, a proprietorship registered in Karaikudi, Tamil Nadu, India ("AdBrainz", "we", "us"). By subscribing to or using any of the Services, you ("Customer", "you") agree to these Terms.</p>

      <h2>1. The Services</h2>
      <p>ProfitJet Pro is a product family. These Terms apply to every product below and to any product we add to profitjetpro.com or its subdomains in future, whether accessed on the web, through a mobile app or through an API:</p>
      <ul className="list-disc space-y-1.5 pl-6">
        {PRODUCTS.map((p) => (
          <li key={p.key}><strong>{p.name}</strong> — {p.tagline}{p.app ? <> ({p.app.replace('https://', '')})</> : null}.</li>
        ))}
      </ul>
      <p>The WhatsApp AI Assistant and the WhatsApp features inside our other products are built on the official WhatsApp Business Cloud API operated by Meta Platforms, Inc. AdBrainz is an independent platform and is not affiliated with, sponsored or endorsed by WhatsApp LLC or Meta Platforms, Inc.</p>

      <h2>2. Accounts & Eligibility</h2>
      <p>You must be a legally operating business and provide accurate business information. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account, including activity by your team members and any API tokens you generate. You must comply with applicable laws of India (including consumer-protection, telecom, TRAI/DLT and data-protection laws) and, where relevant, the WhatsApp Business Messaging Policy.</p>

      <h2>3. Subscriptions, Fees & Limits</h2>
      <p>Services are provided under the plan agreed with you at onboarding, which may comprise a one-time setup fee, a recurring subscription (monthly or annual), prepaid usage credits (for example AI voice minutes) or a combination of these. Plans include usage limits (such as team logins, AI replies, template messages, call minutes, members or branches) which are enforced automatically. Fees are quoted as all-inclusive amounts; where applicable after our GST registration, invoices will show the tax breakdown at no change to the total. Fees are payable in advance; non-payment may lead to suspension after reasonable notice. Prepaid credits are consumed as the Service is used and expire as stated in your plan.</p>

      <h2>4. Acceptable Use</h2>
      <p>You must not use the Services to send spam or unsolicited bulk messages or calls, harass any person, promote illegal products or services, send content that violates WhatsApp/Meta policies or telecom regulations, or misrepresent your identity. You must honour opt-out requests (for example a customer replying STOP) and must not re-contact people who have opted out. We may suspend or terminate accounts that endanger our platform, our messaging or telephony infrastructure, or other customers. Messaging, calling or payment-gateway costs arising from your misuse may be charged to you.</p>

      <h2>5. AI-Generated Content & Calls</h2>
      <p>AI replies, voice conversations, summaries, scores and recommendations are generated automatically from the business information you provide. While the system is designed to answer only from your approved content, AI output may occasionally be inaccurate. You are responsible for reviewing your knowledge base, monitoring conversations and calls, and honouring commitments made in your name. Where calls are recorded or transcribed, you are responsible for giving any notice to callers that applicable law requires. AdBrainz is not liable for business outcomes of individual AI responses.</p>

      <h2>6. Payments Collected From Your Customers</h2>
      <p>Where the Services help you collect payments from your own customers or members (for example by sharing your UPI QR, or by generating payment links through a payment gateway account held in your name, such as Cashfree or Razorpay), the underlying transaction is strictly between you and your customer. AdBrainz is not a party to, and bears no liability for, those transactions, refunds, chargebacks or disputes, and does not hold your customers' money.</p>

      <h2>7. Data</h2>
      <p>Your business data and your customers' data (conversations, call records, member records, buyer requirements and similar) remain yours. We process them only to provide the Services, as described in our Privacy Policy. On termination, you may request export of your data within 30 days.</p>

      <h2>8. Availability & Support</h2>
      <p>We aim for high availability but do not guarantee uninterrupted service; the Services depend on third-party providers (including Meta, telecom carriers, AI model providers and payment gateways) whose outages are outside our control. Support is provided via WhatsApp and email ({SUPPORT_EMAIL}) during business hours per your plan.</p>

      <h2>9. Termination</h2>
      <p>Either party may terminate with notice before the next billing cycle. We may suspend or terminate immediately for material breach of these Terms, including Acceptable Use violations or non-payment. Fees already paid are non-refundable except as stated in our Refund & Cancellation Policy.</p>

      <h2>10. Intellectual Property</h2>
      <p>The Services, their software, designs and content are owned by AdBrainz and its licensors. You receive a limited, non-transferable right to use them for your business during your subscription. You may not copy, resell, reverse-engineer or build a competing product from them.</p>

      <h2>11. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, AdBrainz's total liability for any claim arising out of the Services is limited to the fees paid by you in the three (3) months preceding the claim. We are not liable for indirect, incidental or consequential damages, or loss of profits or data.</p>

      <h2>12. Governing Law</h2>
      <p>These Terms are governed by the laws of India. Courts at Sivaganga District, Tamil Nadu shall have exclusive jurisdiction.</p>

      <h2>13. Changes</h2>
      <p>We may update these Terms; material changes will be notified via WhatsApp, email or the product dashboard. Continued use after changes constitutes acceptance. The current version is always available at profitjetpro.com/terms and applies to all ProfitJet Pro products and subdomains.</p>
    </LegalPage>
  )
}
