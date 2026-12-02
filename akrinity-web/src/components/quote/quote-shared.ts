import { formatRupees } from '@/lib/cart-store';
import type { QuoteView } from '@/lib/auth-client';
import type { TimelineStep } from '@/components/layout/Timeline';

/** Money from the backend, which may be a number or text such as "4,041,929.52". */
export function money(v: number | string | undefined): string {
  const n = typeof v === 'number' ? v : Number(String(v ?? '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) && n > 0 ? formatRupees(n) : '';
}

/** Where a quote stands, from the status text the backend sends (VERIFY the exact words live). */
export type QuoteStage = 'open' | 'awaiting' | 'paid' | 'closed';

export function stageOf(q: QuoteView): QuoteStage {
  const s = String(q.status ?? '')
    .toLowerCase()
    .replace(/[\s_]+/g, '-');
  if (s === 'awaiting-payment') return 'awaiting';
  if (['cancelled', 'refunded', 'returned'].includes(s)) return 'closed';
  if (
    [
      'paid',
      'in-production',
      'ready',
      'ready-to-ship',
      'shipped',
      'in-transit',
      'completed',
    ].includes(s)
  )
    return 'paid';
  return 'open';
}

/** The status the backend sends, as one word: "in_production" and "In production" both become "in-production". */
export function quoteStatus(q: QuoteView): string {
  return String(q.status ?? '')
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-');
}

/** The stages a quote that has been paid goes through, in order. */
const QUOTE_STAGES = ['Quote sent', 'Payment', 'In production', 'Ready to ship', 'Shipped', 'Delivered'];

/** Which stage each status is at (-1 before the quote is sent, 1 while waiting for payment). */
const QUOTE_AT: Record<string, number> = {
  new: 0,
  quoted: 0,
  'awaiting-payment': 1,
  paid: 1,
  'in-production': 2,
  ready: 3,
  'ready-to-ship': 3,
  shipped: 4,
  completed: 5,
};

/** The timeline for a quote order, from the status. Closed quotes show a single closing step. */
export function quoteSteps(q: QuoteView): TimelineStep[] {
  const s = quoteStatus(q);
  const closed: Record<string, string> = { cancelled: 'Cancelled', refunded: 'Refunded', returned: 'Returned' };
  if (closed[s]) {
    return [
      { title: 'Quote sent', state: 'done' },
      { title: closed[s], state: 'now' },
    ];
  }
  const at = QUOTE_AT[s] ?? 0;
  return QUOTE_STAGES.map((title, i) => {
    const note = i === 1 && s === 'awaiting-payment' ? 'Waiting for your payment.' : undefined;
    return { title, note, state: i < at ? 'done' : i === at ? 'now' : 'next' } as TimelineStep;
  });
}

/** One sentence for the customer, saying where the order is now. */
export function quoteHeadline(q: QuoteView): string {
  const map: Record<string, string> = {
    new: 'We are reviewing your request',
    quoted: 'Your quote is ready',
    'awaiting-payment': 'Waiting for your payment',
    paid: 'Payment received',
    'in-production': 'In production',
    ready: 'Ready to ship',
    'ready-to-ship': 'Ready to ship',
    shipped: 'Shipped',
    completed: 'Delivered',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
    returned: 'Returned',
  };
  return map[quoteStatus(q)] ?? 'Order received';
}

const query = (l: { ref: string; exp: string; token: string }) =>
  new URLSearchParams({ ref: l.ref, exp: l.exp, token: l.token }).toString();

/** The website's own payment page for this quote (it sends the customer on to the Easebuzz payment). */
export const payHref = (l: { ref: string; exp: string; token: string }): string =>
  `/quote/pay?${query(l)}`;

/** The page where the customer approves the quote. */
export const acceptHref = (l: { ref: string; exp: string; token: string }): string =>
  `/quote/accept?${query(l)}`;

/** Only an https link goes to the payment page. */
export const safePayUrl = (u: string | undefined): string => (u && /^https:\/\//i.test(u) ? u : '');

/** The signed link from the email, read from the page address. */
export function readLink(sp: { ref?: string; exp?: string; token?: string }) {
  return { ref: sp.ref ?? '', exp: sp.exp ?? '', token: sp.token ?? '' };
}
