import { LegalPage, usePageTitle } from '../ui.jsx'

export default function Refund() {
  usePageTitle('Refund Policy')
  return (
    <LegalPage title="Refund & Cancellation Policy" updated="11 August 2026">
      <p>This policy applies to subscriptions and fees paid to <strong>AdBrainz Technologies</strong> for the ProfitJet Pro platform.</p>

      <h2>1. Free Demo Before You Pay</h2>
      <p>We provide a live demonstration (and, where offered, a free trial period) before any payment, so you can evaluate the Service on your own WhatsApp before subscribing.</p>

      <h2>2. Setup Fee</h2>
      <p>The one-time setup fee covers real work performed for you — WhatsApp Business API onboarding, number configuration, catalog feeding and AI training. It is <strong>non-refundable once setup work has started</strong>. If you cancel before we begin setup, it is refunded in full.</p>

      <h2>3. Monthly Subscriptions</h2>
      <p>Monthly fees are charged in advance and are non-refundable for the running month. You may cancel anytime before your next billing date to stop future charges; the Service remains active until the end of the paid period.</p>

      <h2>4. Annual Subscriptions</h2>
      <p>If you cancel an annual plan within the first 15 days of its start, we refund the unused portion after deducting one month at the standard monthly rate and any payment-gateway charges. After 15 days, annual fees are non-refundable, but the Service remains active for the full paid term.</p>

      <h2>5. Service-Failure Refunds</h2>
      <p>If a verified, platform-wide failure on our side keeps your Service non-functional for more than 72 continuous hours in a billing month (excluding outages of WhatsApp/Meta, AI providers or your internet), you may request a pro-rated credit or refund for the affected days.</p>

      <h2>6. What Is Not Refundable</h2>
      <p>Charges arising from your own use (e.g., template messages already sent), suspension due to policy violations or non-payment, and third-party costs already incurred on your behalf.</p>

      <h2>7. How to Request</h2>
      <p>Message us on WhatsApp at +91 72006 02721 with your business name and payment reference. Approved refunds are processed to the original payment method within 7–10 working days.</p>
    </LegalPage>
  )
}
