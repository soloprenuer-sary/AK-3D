import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/layout/LegalPage';
import { site } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms and conditions',
  description: 'Terms for orders, payment, custom work and the files you send to Akrinity.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    heading: 'About these terms',
    body: [
      'These terms apply to everything you buy from Akrinity ("we", "us") through akrinity.in. By placing an order or creating an account you agree to them. If you do not agree, please do not order.',
      `Our address is ${site.studioAddress}.${site.gstin ? ` GSTIN: ${site.gstin}.` : ''}`,
    ],
  },
  {
    id: 'orders',
    heading: 'Orders',
    body: [
      'When you place an order we email you a confirmation. That email only confirms we received your order. An order is accepted when we confirm it for printing or dispatch.',
      'We may refuse or cancel an order, for example if a price or description is wrong, an item cannot be made as described, or we suspect fraud. If that happens we refund anything you have paid.',
      'You can order as a guest or with an account. Please give correct contact and delivery details. We are not responsible for a late or failed delivery caused by wrong details.',
    ],
  },
  {
    id: 'prices',
    heading: 'Prices and payment',
    body: [
      'Prices are in Indian rupees and include GST unless the page says otherwise. Shipping charges, if any, are shown before you pay.',
      'You can pay online by UPI, card or net banking through our payment partner, Cashfree, or by cash on delivery where checkout offers it. Cash on delivery is not available for made-to-order or personalised items, or for orders above the limit applied at checkout. Any cash on delivery fee is shown before you place the order.',
      'Bulk prices on a product page are for information. To buy at a bulk price, send a {{/business|bulk quote request}} and we confirm the price in writing.',
    ],
  },
  {
    id: 'made-to-order',
    heading: 'Made-to-order and personalised items',
    body: [
      'Items marked "Made to order" are printed after you order, so they take longer. The product page shows the expected time.',
      'Personalised items (for example name plates) are made from the text you type, exactly as typed. Please check the spelling before you pay. They cannot be returned unless faulty.',
    ],
  },
  {
    id: 'custom',
    heading: 'Custom printing and quotes',
    body: [
      'For custom work we send a quote. A quote can be accepted within 7 days of the day we send it, unless the quote says otherwise. Work starts after you approve the quote and pay the amount it asks for.',
      'Printed parts can differ a little from the preview in colour, surface and size. We tell you before printing if we expect a problem with your file. See {{/how-we-print|how we print}} and the {{/materials|materials}} page.',
    ],
  },
  {
    id: 'files',
    heading: 'Files you send us',
    body: [
      "You confirm that you own the file or have the right to have it printed, and that printing it does not break anyone's rights.",
      [
        'We do not print licensed or copyrighted characters or logos without proof of permission.',
        'We do not print weapons or weapon parts, or items we consider unsafe or illegal.',
        'We may refuse or stop a job for these reasons and refund what you paid for the part not yet made.',
      ],
      'See the {{/terms/files|file terms}} for how we store and delete your files.',
    ],
  },
  {
    id: 'shipping',
    heading: 'Shipping and delivery',
    body: [
      'We ship across India through courier partners. Delivery times shown are estimates, not promises. See {{/shipping|shipping}} for details.',
      'Risk in the goods passes to you on delivery. Please check the parcel when it arrives and send us photos within 2 days of delivery if something is damaged.',
    ],
  },
  {
    id: 'returns',
    heading: 'Cancellations, returns and refunds',
    body: [
      'You can cancel an order before we start printing it. Once printing has started, made-to-order and personalised items cannot be cancelled. We charge no cancellation or processing fee; for the return of an unused ready-made item, the reverse shipping charge applies. See {{/refunds|refunds and cancellation}}.',
      'If an item arrives damaged, faulty or not as described, tell us within 2 days of delivery and we will repair, replace or refund it. See {{/returns|returns and warranty}}.',
    ],
  },
  {
    id: 'use',
    heading: 'Using the products safely',
    body: [
      'Read the {{/care|care and safety}} page. Printed items have limits on heat, load and use. For example, kitchen pieces are for holding utensils and are not for food contact, lamps are decorative and must be used with the bulb size shown, and items are not toys unless we say so.',
    ],
  },
  {
    id: 'ip',
    heading: 'Our designs and this website',
    body: [
      'The Akrinity designs, photos, text and drawings on this site belong to us or are used with permission. Please do not copy, resell or republish them without asking. Buying a printed item does not give you the right to copy the design.',
    ],
  },
  {
    id: 'accounts',
    heading: 'Your account',
    body: [
      'Keep your password private. You are responsible for what happens under your account. Tell us at once if you think someone else has used it. We may close an account that is used to abuse the shop or break these terms.',
      'How we handle your information is explained in the {{/privacy|privacy policy}}.',
    ],
  },
  {
    id: 'liability',
    heading: 'Our responsibility',
    body: [
      'We are responsible for goods that are faulty or not as described, as set out in these terms and the law. Beyond that, we are not liable for indirect or consequential loss, or for loss caused by events we cannot control. Nothing in these terms limits rights you have under Indian consumer law that cannot be limited.',
    ],
  },
  {
    id: 'law',
    heading: 'Governing law and disputes',
    body: [
      'These terms are governed by the laws of India. Courts in Bhiwandi have jurisdiction, subject to your rights under consumer law. Please contact us first at {{/contact|contact}} and we will try to resolve the issue. You can also use our {{/grievance|grievance process}}.',
    ],
  },
  {
    id: 'changes',
    heading: 'Changes and contact',
    body: [
      'We may update these terms. The version that applies to your order is the one on the site when you placed it. The "last updated" date at the top shows the latest version.',
      `Questions: ${site.supportEmail} or ${site.whatsappText}.`,
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms and conditions"
      intro="The rules for buying from Akrinity: orders, payment, custom work and the files you send us."
      updated="29 November 2026"
      sections={SECTIONS}
    />
  );
}
