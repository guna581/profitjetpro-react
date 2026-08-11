import { LegalPage, usePageTitle } from '../ui.jsx'

export default function Terms() {
  usePageTitle('Terms & Conditions')
  return (
    <LegalPage title="Terms & Conditions" updated="11 August 2026">
      <p>These Terms & Conditions ("Terms") govern the use of the ProfitJet Pro platform, website (profitjetpro.com), applications and related services ("Services") provided by <strong>AdBrainz Technologies</strong>, a proprietorship registered in Karaikudi, Tamil Nadu, India ("AdBrainz", "we", "us"). By subscribing to or using the Services, you ("Customer", "you") agree to these Terms.</p>

      <h2>1. The Service</h2>
      <p>ProfitJet Pro provides WhatsApp business automation — including AI-assisted replies, lead capture, appointment booking, order management and payment-collection tools — built on the official WhatsApp Business Cloud API operated by Meta Platforms, Inc. AdBrainz is an independent platform and is not affiliated with, sponsored or endorsed by WhatsApp LLC or Meta Platforms, Inc.</p>

      <h2>2. Accounts & Eligibility</h2>
      <p>You must be a legally operating business and provide accurate business information. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account, including activity by your team members. You must comply with the WhatsApp Business Messaging Policy and applicable laws (including consumer-protection, telecom and data-protection laws of India).</p>

      <h2>3. Subscriptions, Fees & Limits</h2>
      <p>Services are provided under the plan agreed with you at onboarding, comprising a one-time setup fee and a recurring subscription (monthly or annual). Plans include usage limits (such as team logins, AI replies per month and template messages per month) which are enforced automatically. Fees are quoted as all-inclusive amounts; where applicable after our GST registration, invoices will show the tax breakdown at no change to the total. Fees are payable in advance; non-payment may lead to suspension after reasonable notice.</p>

      <h2>4. Acceptable Use</h2>
      <p>You must not use the Services to send spam or unsolicited bulk messages, harass any person, promote illegal products or services, send content that violates WhatsApp/Meta policies, or misrepresent your identity. We may suspend or terminate accounts that endanger our platform, our WhatsApp infrastructure or other customers. Messaging costs arising from your misuse may be charged to you.</p>

      <h2>5. AI-Generated Content</h2>
      <p>AI replies are generated automatically from the business information you provide. While the system is designed to answer only from your approved content, AI output may occasionally be inaccurate. You are responsible for reviewing your knowledge base, monitoring conversations, and honouring commitments made in your name. AdBrainz is not liable for business outcomes of individual AI responses.</p>

      <h2>6. Payments Collected From Your Customers</h2>
      <p>Where the platform assists you in collecting payments (for example by sharing your UPI QR or payment links), the underlying transaction is strictly between you and your customer. AdBrainz is not a party to, and bears no liability for, those transactions, refunds or disputes.</p>

      <h2>7. Data</h2>
      <p>Your business data and your customers' conversation data remain yours. We process them only to provide the Services, as described in our Privacy Policy. On termination, you may request export of your data within 30 days.</p>

      <h2>8. Availability & Support</h2>
      <p>We aim for high availability but do not guarantee uninterrupted service; the Services depend on third-party providers (including Meta and AI model providers) whose outages are outside our control. Support is provided via WhatsApp during business hours per your plan.</p>

      <h2>9. Termination</h2>
      <p>Either party may terminate with notice before the next billing cycle. We may suspend or terminate immediately for material breach of these Terms, including Acceptable Use violations or non-payment. Fees already paid are non-refundable except as stated in our Refund Policy.</p>

      <h2>10. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, AdBrainz's total liability for any claim arising out of the Services is limited to the fees paid by you in the three (3) months preceding the claim. We are not liable for indirect, incidental or consequential damages, or loss of profits or data.</p>

      <h2>11. Governing Law</h2>
      <p>These Terms are governed by the laws of India. Courts at Sivaganga District, Tamil Nadu shall have exclusive jurisdiction.</p>

      <h2>12. Changes</h2>
      <p>We may update these Terms; material changes will be notified via WhatsApp or the dashboard. Continued use after changes constitutes acceptance.</p>
    </LegalPage>
  )
}
