'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { fetchQuote, startQuotePayment, type QuoteLink, type QuoteView } from '@/lib/auth-client';
import { acceptHref, money, stageOf } from './quote-shared';

type View =
  | { kind: 'loading' }
  | { kind: 'opening'; quote: QuoteView }
  | { kind: 'paid'; quote?: QuoteView }
  | { kind: 'accept' }
  | { kind: 'closed' }
  | { kind: 'error'; message: string; quote?: QuoteView };

/** Sends the customer on to the Easebuzz payment for an approved quote. */
export function QuotePay({ link }: { link: QuoteLink }) {
  const badLink = !link.ref || !link.exp || !link.token;
  const [view, setView] = useState<View>({ kind: 'loading' });
  const started = useRef(false);

  const run = useCallback(async () => {
    const got = await fetchQuote(link);
    if ('error' in got) return setView({ kind: 'error', message: got.error });
    const quote = got.quote;
    const stage = stageOf(quote);
    if (stage === 'paid') return setView({ kind: 'paid', quote });
    if (stage === 'closed') return setView({ kind: 'closed' });
    if (stage === 'open') return setView({ kind: 'accept' });
    setView({ kind: 'opening', quote });
    const pay = await startQuotePayment(link);
    if ('paid' in pay) return setView({ kind: 'paid', quote });
    if ('error' in pay) return setView({ kind: 'error', message: pay.error, quote });
    window.location.assign(pay.redirect);
  }, [link]);

  useEffect(() => {
    if (badLink || started.current) return;
    started.current = true;
    run();
  }, [badLink, run]);

  if (badLink)
    return <p role="alert">This link is not valid. Check the payment email we sent you.</p>;

  if (view.kind === 'loading') return <p className="muted">Loading your quote…</p>;

  if (view.kind === 'accept')
    return (
      <div className="qa-card" style={{ maxWidth: 560 }}>
        <h2 className="qa-h">Approve your quote first</h2>
        <p>Payment opens once you approve the quote and give your delivery address.</p>
        <Link className="btn btn-primary" href={acceptHref(link)}>
          Go to the quote
        </Link>
      </div>
    );

  if (view.kind === 'closed')
    return (
      <p role="alert">This quote was cancelled. Reply to the quote email if you want it again.</p>
    );

  if (view.kind === 'paid')
    return (
      <div className="qa-card" style={{ maxWidth: 560 }} role="status">
        <h2 className="qa-h">Already paid</h2>
        <p>We have your payment for quote {view.quote?.ref ?? link.ref}. Thank you.</p>
        <Link className="btn btn-primary" href="/track-order">
          Track your order
        </Link>
      </div>
    );

  if (view.kind === 'error')
    return (
      <div className="qa-card" style={{ maxWidth: 560 }}>
        <h2 className="qa-h">We could not open the payment</h2>
        <p role="alert">{view.message}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setView({ kind: 'loading' });
            run();
          }}
        >
          Try again
        </button>
      </div>
    );

  return (
    <div className="qa-card" style={{ maxWidth: 560 }} role="status">
      <h2 className="qa-h">Opening secure payment</h2>
      <p>
        {money(view.quote.price)
          ? `You pay ${money(view.quote.price)} for quote ${view.quote.ref ?? link.ref}. `
          : ''}
        Easebuzz opens in a moment. UPI, cards and net banking work.
      </p>
      <p className="meta">If nothing happens, wait a few seconds or reload this page.</p>
    </div>
  );
}
