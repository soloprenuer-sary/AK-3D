'use client';

import { useRef, useState } from 'react';

export interface SlideItem {
  src: string;
  alt: string;
  caption: string;
}

/** A picture slider with previous and next buttons and dots. Swipe works on phones. */
export function StudioSlider({
  slides,
  label = 'Our story',
  eager = false,
}: {
  slides: SlideItem[];
  /** The name read out for the slider. */
  label?: string;
  /** Load the picture at once, for a slider at the top of a page. */
  eager?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const last = slides.length - 1;
  const go = (i: number) => setIndex(Math.max(0, Math.min(last, i)));
  const current = slides[index];

  return (
    <section
      className="studio-slider"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <figure
        className="ss-stage"
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const from = touchX.current;
          const to = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (from === null || to === undefined || Math.abs(to - from) < 40) return;
          go(index + (to < from ? 1 : -1));
        }}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={1200}
          height={900}
          loading={eager ? 'eager' : 'lazy'}
          className="ss-img"
        />
        <figcaption className="ss-caption">
          <span className="ss-count">
            {index + 1} / {slides.length}
          </span>
          {current.caption}
        </figcaption>
      </figure>
      <div className="ss-controls">
        <button
          type="button"
          className="ss-btn"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous picture"
        >
          ←
        </button>
        <div className="ss-dots" role="group" aria-label="Choose a picture">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className="ss-dot"
              aria-label={`Show picture ${i + 1}: ${s.caption}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="ss-btn"
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Next picture"
        >
          →
        </button>
      </div>
    </section>
  );
}
