import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/layout/LegalPage';
import { site } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Akrinity collects, uses and protects your personal information.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'who',
    heading: 'Who we are',
    body: [
      `Akrinity ("we", "us") runs this website and the 3D printing studio behind it. Our address is ${site.studioAddress}.`,
      'This policy explains what personal information we collect when you use akrinity.in, why we collect it, who we share it with, and the choices you have. It follows the Digital Personal Data Protection Act, 2023 and other Indian law that applies to us.',
    ],
  },
  {
    id: 'collect',
    heading: 'Information we collect',
    body: [
      'We collect only what we need to run the shop and make your order.',
      [
        'Account details: your name, email address, phone number and password (the password is stored in a protected form, never as plain text).',
        'Order details: the products you order, delivery and billing addresses, and your GSTIN if you give one for a GST invoice.',
        'Quote and design requests: what you ask for, your measurements and notes, and the files you upload.',
        'Messages you send us through the contact, quote or business forms.',
        'Technical data: your IP address, device type and browser, used to run the site securely.',
        'Cart details: if you enter your email at checkout, we keep it with the items in your cart.',
        'Payment status from our payment provider. We do not see or store your full card number, UPI PIN or net-banking password.',
      ],
    ],
  },
  {
    id: 'use',
    heading: 'How we use your information',
    body: [
      [
        'To create and manage your account and to sign you in.',
        'To take, print, pack, ship and invoice your orders, and to tell you about their progress.',
        'To prepare quotes and to model or repair files you send us.',
        'To answer your questions and handle returns, refunds and complaints.',
        'To send order and account emails. These are not marketing.',
        'To remind you by email about items you left at checkout.',
        'To send offers and news, only if you agree. You can stop at any time.',
        'To keep the site secure, prevent fraud and fix problems.',
        'To meet legal duties, such as tax and accounting records.',
      ],
    ],
  },
  {
    id: 'consent',
    heading: 'Consent and your choices',
    body: [
      'We process your information with your consent, or where the law allows it because you asked for a service (for example, an order) or because we must keep records.',
      `You can withdraw consent at any time by writing to ${site.supportEmail}. Withdrawing consent does not affect what we did before you withdrew it, and we may still need to keep some records the law requires.`,
      'We ask separately before sending marketing messages. Account and order messages are not marketing.',
    ],
  },
  {
    id: 'share',
    heading: 'Who we share it with',
    body: [
      'We do not sell your personal information. We share it only with the services that help us run the shop, and only what they need:',
      [
        'Payment provider: Cashfree, to take your online payment.',
        'Courier and shipping partners, to deliver your order (your name, address and phone number).',
        'Email service providers, to send order, account and marketing emails. If you message us on WhatsApp, WhatsApp handles that conversation.',
        'Website and hosting providers: our website is hosted by Vercel and our store data by Hostinger. Their servers may be outside India.',
        'Google Maps, only if you choose to show the live map on the contact page.',
        'Our accountant and tax advisers, where needed for records.',
        'Authorities, when the law requires it.',
      ],
    ],
  },
  {
    id: 'files',
    heading: 'Your 3D files',
    body: [
      'Files you upload for a quote or an order are private. Only you and the studio team can open them. We use them only to quote and make your order.',
      'We keep uploaded files while we need them to quote, make and support your order. You can ask us to delete them, and we will unless the law or an open dispute requires us to keep them. See also the {{/terms/files|file terms}}.',
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies and similar technology',
    body: [
      'We use a small number of cookies and similar browser storage:',
      [
        'Essential: keep you signed in and remember your cart. The site does not work properly without them.',
        'Convenience: your browser remembers your cart, wishlist and compare list. We do not use analytics or advertising cookies.',
        'Security: help us block automated abuse of sign-up and contact forms.',
        'Instagram: where the home page shows Instagram reels, Instagram may set its own cookies when they load. See Instagram\'s privacy policy.',
      ],
      'You can clear or block cookies in your browser settings, but parts of the site may then stop working.',
    ],
  },
  {
    id: 'keep',
    heading: 'How long we keep information',
    body: [
      [
        'Account details: while your account is open. When you ask us to close it, we delete them unless we must keep them.',
        'Order and invoice records: as long as tax and accounting law requires, which is at least six years.',
        'Quote requests and messages: while we need them to answer you and handle later questions, or until you ask us to delete them.',
        'Uploaded files: see "Your 3D files" above.',
        'Marketing contact details: until you unsubscribe.',
      ],
    ],
  },
  {
    id: 'rights',
    heading: 'Your rights',
    body: [
      'You can ask us to:',
      [
        'tell you what personal information we hold about you,',
        'correct information that is wrong or out of date,',
        'delete your information, where we are not required to keep it,',
        'stop sending you marketing messages,',
        'nominate someone to act for you if you cannot.',
      ],
      `Write to ${site.supportEmail}. We may ask you to confirm who you are first. You can also change your details yourself in your {{/account|account}}.`,
    ],
  },
  {
    id: 'children',
    heading: 'Children',
    body: [
      "Our shop is meant for adults. If you are under 18, please ask a parent or guardian to place orders for you. We do not knowingly collect information from children without a parent or guardian's consent.",
    ],
  },
  {
    id: 'security',
    heading: 'How we protect your information',
    body: [
      'We use encrypted connections (HTTPS), store passwords in a protected form, limit who can open your data and files, and use rate limits and checks to block abuse. No system is perfectly secure. If a breach affects your information we will tell you and the authorities as the law requires.',
    ],
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    body: [
      'We may update this policy. The "last updated" date at the top shows when. If a change matters to you we will tell you by email or on the site.',
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What we collect, why we collect it, who sees it, and what you can ask us to do with it."
      updated="29 November 2026"
      sections={SECTIONS}
    />
  );
}
