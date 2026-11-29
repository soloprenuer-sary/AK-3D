import type { ReactNode } from 'react';
import Link from 'next/link';

export interface LegalSection {
  id: string;
  heading: string;
  /** A string is a paragraph; an array is a bulleted list. */
  body: (string | string[])[];
}

/**
 * Text markup used in the legal pages:
 *   {{/path|link text}}  a link to another page on the site
 */
function rich(text: string): ReactNode[] {
  return text.split(/(\{\{.*?\}\})/g).map((part, i) => {
    if (part.startsWith('{{')) {
      const [href, label] = part.slice(2, -2).split('|');
      return (
        <Link key={i} href={href}>
          {label}
        </Link>
      );
    }
    return part;
  });
}

/** A long legal document: contents list and numbered sections. */
export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  /** For example "29 November 2026". Change it whenever the wording changes. */
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main id="main">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>

      <section className="wrap legal-head">
        <span className="tag accent">Akrinity</span>
        <h1 className="d">{title}</h1>
        <p>{intro}</p>
        <p className="meta">Last updated: {updated}</p>
      </section>

      <section className="wrap legal">
        <nav className="legal-toc" aria-label="On this page">
          <b>On this page</b>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#s-${s.id}`}>{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-body">
          {sections.map((s, n) => (
            <section key={s.id} id={`s-${s.id}`} aria-labelledby={`h-${s.id}`}>
              <h2 id={`h-${s.id}`}>
                <span aria-hidden="true">{n + 1}.</span> {s.heading}
              </h2>
              {s.body.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i}>
                    {b.map((li) => (
                      <li key={li}>{rich(li)}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{rich(b)}</p>
                ),
              )}
            </section>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'var(--sec)' }}>
        <div
          className="info-hero"
          style={{ gridTemplateColumns: '1fr auto', alignItems: 'center' }}
        >
          <div>
            <h2 className="d" style={{ fontSize: 40 }}>
              Questions <span className="hl">about this?</span>
            </h2>
            <p className="muted" style={{ marginTop: 8 }}>
              Write to the studio and we will answer.
            </p>
          </div>
          <Link className="btn btn-primary" href="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
