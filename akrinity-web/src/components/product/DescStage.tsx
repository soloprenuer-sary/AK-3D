'use client';

import { useCallback, useEffect, useState } from 'react';
import type { DescBlock } from '@/lib/product-content';
import { Pic } from '@/components/ui/Pic';

export interface StagePicture {
  src: string;
  alt: string;
  caption: string;
}

function Prose({ blocks }: { blocks: DescBlock[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        if (b.t === 'h') return <h3 key={i}>{b.text}</h3>;
        if (b.t === 'p') return <p key={i}>{b.text}</p>;
        if (b.t === 'lead')
          return (
            <p key={i} className="lead">
              {b.text}
            </p>
          );
        if (b.t === 'ul')
          return (
            <ul key={i} className="ticks">
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          );
        return null;
      })}
    </div>
  );
}

/** The text split into sections, one per heading. With too few headings every block is its own section. */
function toSections(blocks: DescBlock[]): DescBlock[][] {
  const byHeading: DescBlock[][] = [];
  for (const b of blocks) {
    if (b.t === 'h' || byHeading.length === 0) byHeading.push([b]);
    else byHeading[byHeading.length - 1].push(b);
  }
  return byHeading.length >= 3 ? byHeading : blocks.map((b) => [b]);
}

/** Words in a block of text, for the phone "Read more" cut-off. */
function wordsIn(b: DescBlock): number {
  const text = b.t === 'ul' ? b.items.join(' ') : 'text' in b ? b.text : '';
  return text.split(/\s+/).filter(Boolean).length;
}

/** On phones the text stops after about this many words; the rest waits behind "Read more". */
const PHONE_WORDS = 400;

/** Splits the sections into the part shown on phones at first and the rest (collapsed on phones). */
function splitAt(sections: DescBlock[][]): { head: DescBlock[][]; tail: DescBlock[][] } {
  let total = 0;
  for (const s of sections) total += s.reduce((n, b) => n + wordsIn(b), 0);
  if (total <= PHONE_WORDS) return { head: sections, tail: [] };
  let used = 0;
  let cut = sections.length;
  for (let i = 0; i < sections.length; i++) {
    const w = sections[i].reduce((n, b) => n + wordsIn(b), 0);
    // Stop before the block that would go past the limit (the first block is always shown).
    if (i > 0 && used + w > PHONE_WORDS) {
      cut = i;
      break;
    }
    used += w;
  }
  return { head: sections.slice(0, cut), tail: sections.slice(cut) };
}

/** Seconds each picture stays before the next one fades in. */
const SLIDE_SECONDS = 5;

/**
 * The description: text on the left, and on the right a column that stays in view while the text
 * scrolls. It holds one square picture that changes by itself every ${SLIDE_SECONDS} seconds with a soft
 * cross-fade (it waits after a thumbnail is pressed and while the pointer is over it), and the
 * thumbnails. Wide banners and pictures that fail to load are dropped. On phones the column sits
 * above the text.
 */
export function DescStage({ blocks, pictures }: { blocks: DescBlock[]; pictures: StagePicture[] }) {
  const sections = toSections(blocks);
  const { head, tail } = splitAt(sections);
  const [more, setMore] = useState(false);
  const collapsible = tail.length > 0;
  const moreButton = collapsible ? (
    <button
      type="button"
      className="dg-more-btn"
      aria-expanded={more}
      onClick={() => setMore((o) => !o)}
    >
      {more ? 'Show less' : 'Read more'}
    </button>
  ) : null;
  const tailBlock = collapsible ? (
    <div className={more ? 'dg-tail open' : 'dg-tail'}>
      {tail.map((s, i) => (
        <div key={`t${i}`} className="dg-sec">
          <Prose blocks={s} />
        </div>
      ))}
    </div>
  ) : null;
  const [bad, setBad] = useState<Set<string>>(new Set());
  const shown = pictures.filter((p) => !bad.has(p.src));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = shown.length;

  const drop = useCallback((src: string) => {
    setBad((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));
  }, []);

  // Move to the next picture every few seconds. Pressing a thumbnail restarts the wait.
  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), SLIDE_SECONDS * 1000);
    return () => window.clearTimeout(id);
  }, [active, count, paused]);

  const index = Math.min(active, Math.max(0, count - 1));
  const hasSide = count > 0;
  // Large slides download as they come up (the current one and the next), not all at once.
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1]));
  const upNext = count > 0 ? (index + 1) % count : 0;
  if (count > 0 && !(seen.has(index) && seen.has(upNext))) {
    setSeen(new Set(seen).add(index).add(upNext));
  }

  if (!hasSide) {
    return (
      <div className="dg dg-solo">
        <div className="dg-text">
          {collapsible ? (
            <>
              {head.map((sec, i) => (
                <div key={i} className="dg-sec">
                  <Prose blocks={sec} />
                </div>
              ))}
              {tailBlock}
              {moreButton}
            </>
          ) : (
            <Prose blocks={blocks} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="dg">
      <div className="dg-text">
        {head.map((sec, i) => (
          <div key={i} className="dg-sec">
            <Prose blocks={sec} />
          </div>
        ))}
        {tailBlock}
        {moreButton}
      </div>

      <aside className="dg-side" aria-label="Pictures and summary">
        <div
          className="dg-pic"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {shown.map((p, i) =>
            seen.has(i) ? (
              <Pic
                key={p.src}
                className={i === index ? 'dg-slide on' : 'dg-slide'}
                src={p.src}
                alt={i === index ? p.alt || p.caption : ''}
                aria-hidden={i === index ? undefined : true}
                sizes="(max-width: 959px) 100vw, 560px"
                widths={[384, 640, 750, 828, 1080]}
                onLoad={(e) => {
                  const im = e.currentTarget;
                  if (im.naturalHeight > 0 && im.naturalWidth / im.naturalHeight > 2.4) drop(p.src);
                }}
                onError={() => drop(p.src)}
              />
            ) : null,
          )}
          {shown[index]?.caption ? <span className="dg-cap">{shown[index].caption}</span> : null}
        </div>
        {count > 1 && (
          <div className="dg-thumbs" role="group" aria-label="Choose a picture">
            {shown.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className={i === index ? 'dg-th on' : 'dg-th'}
                aria-label={`Show picture ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => {
                  setActive(i);
                }}
              >
                <Pic
                  src={p.src}
                  alt=""
                  sizes="58px"
                  widths={[256]}
                  onLoad={(e) => {
                    const im = e.currentTarget;
                    if (im.naturalHeight > 0 && im.naturalWidth / im.naturalHeight > 2.4)
                      drop(p.src);
                  }}
                  onError={() => drop(p.src)}
                />
              </button>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
