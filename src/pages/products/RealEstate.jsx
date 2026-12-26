import ProductPage from './ProductPage.jsx'
import { productByKey } from '../../products.js'

/**
 * Positioning rules for this product: aimed at real-estate companies with a
 * sales team, framed as "qualified, site-visit-ready buyers" — never "leads
 * for sale", and never a public price.
 */
export default function RealEstate() {
  return (
    <ProductPage
      product={productByKey('real-estate')}
      badge="For real-estate sales teams"
      headline={<>Stop chasing enquiries. <span className="text-sky-200">Start walking buyers through properties.</span></>}
      intro="ProfitJet Real Estate turns the flood of WhatsApp enquiries from your ads and portals into qualified, site-visit-ready buyers. The AI learns each buyer's area, budget, type and timeline, scores their intent, matches them to the right inventory and books the site visit — your team steps in when a buyer is ready to talk."
      ctaText="Hi! We are a real-estate company with a sales team. I want a demo of ProfitJet Real Estate."
      ctaLabel="Book a demo call"
      problem={{
        title: 'More enquiries is not the problem. Unqualified enquiries are.',
        sub: 'Ad spend goes up, the team drowns in "price enna?" messages, and the serious buyer waits too long for a reply.',
        cards: [
          { icon: '🌊', title: 'The team cannot keep up', body: 'Hundreds of enquiries a month, each needing the same five questions before anyone knows if they are serious.' },
          { icon: '🎯', title: 'Wrong property, wrong buyer', body: 'Brochures sent to everyone. Nobody tracks what the buyer actually wanted, so the match is luck.' },
          { icon: '🚶', title: 'Site visits do not happen', body: 'The visit is the real conversion — yet most qualified buyers never get booked, reminded or followed up.' },
        ],
      }}
      features={{
        title: 'A buyer engine, not a chat tool',
        sub: 'Every stage from first enquiry to registration — measured.',
        cards: [
          { icon: '🤖', title: 'AI qualification on WhatsApp', body: 'Conversationally learns area, budget, property type, purpose, financing and timeline — in Tamil, English or Tanglish — and builds a structured buyer profile.' },
          { icon: '🔥', title: 'Buyer intent score', body: 'Every buyer scored hot, warm or cold from timeline, budget clarity, financing, responsiveness and visit willingness. Your team calls the hot ones first.' },
          { icon: '🏠', title: 'Property matching with photos', body: 'Only the top matches are shared, with photos, in the chat. Gated prices and exact addresses are never revealed without your say-so.' },
          { icon: '📅', title: 'Site-visit booking & outcomes', body: 'The AI books the visit, sends reminders, and your team records the outcome — interested, negotiating, not interested — in one tap.' },
          { icon: '🤝', title: 'Deal pipeline', body: 'Negotiation → token → agreement → loan → registered. Token puts the property on hold; registration marks it sold.' },
          { icon: '📈', title: 'Funnel & marketing reports', body: 'Enquiry → qualified → matched → visit → booking, per ad headline and source. See which campaign actually produces buyers, not just clicks.' },
          { icon: '🔔', title: 'New-inventory alerts', body: 'List a property and every waiting, consenting buyer who matches is told automatically.' },
          { icon: '📥', title: 'Import, export & lead stages', body: 'Bring in properties and buyers from Excel. Lead stages are derived from real activity, never typed by hand.' },
          { icon: '🧠', title: 'AI you control', body: 'Every AI-billed action is a button by default — analyse a chat, write a marketing brief — with per-feature automation when you want it.' },
        ],
      }}
      steps={{
        title: 'From demo to live in a week',
        items: [
          { title: 'Demo call', body: 'We walk your sales head through the buyer journey on a real WhatsApp number.' },
          { title: 'Load your inventory', body: 'Properties imported from your sheet, with approvals, pricing rules and photos.' },
          { title: 'Connect your enquiry sources', body: 'Meta click-to-WhatsApp ads, portals and your website all land in one qualified pipeline.' },
          { title: 'Your team sells', body: 'Hot buyers, matched properties and booked visits waiting on the dashboard every morning.' },
        ],
      }}
      who={{
        title: 'Built for teams, not solo agents',
        sub: 'ProfitJet Real Estate pays off when there is real enquiry volume to qualify.',
        left: ['Builders and promoters selling flats, villas and plots', 'Real-estate companies with 3+ people on enquiries', 'Teams handling 100+ WhatsApp enquiries a month'],
        right: ['Companies running Meta or portal campaigns', 'Sales heads who want funnel numbers, not guesses', 'Multi-project developers with changing inventory'],
      }}
      faq={[
        { q: 'Does the AI reveal our prices?', a: 'Only what you allow. Prices and exact addresses can be gated per property; the AI shares them only when you have marked them public.' },
        { q: 'Is this a CRM?', a: 'It is a buyer acquisition and qualification engine on WhatsApp, with a deal pipeline and reports built around the site visit. Your team works from it daily, but its job is to produce site-visit-ready buyers.' },
        { q: 'We are a two-person agency. Is it for us?', a: 'Probably not yet. The product is designed for companies with a sales team and steady enquiry volume. Our WhatsApp AI Assistant may suit you better.' },
        { q: 'How is pricing shared?', a: 'On the demo call, with a pricing sheet matched to your team size and volume.' },
      ]}
    />
  )
}
