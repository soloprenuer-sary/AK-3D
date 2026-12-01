'use client';

import { useEffect } from 'react';
import { Carousel } from '@/components/ui/Carousel';
import { INSTAGRAM_PROFILE, REELS } from '@/lib/reels';

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const EMBED_SCRIPT = 'https://www.instagram.com/embed.js';

/** Instagram reels in a slider, from the list in lib/reels.ts. Nothing is shown while the list is empty. */
export function ReelsStrip() {
  const shown = REELS.slice(0, 24);

  useEffect(() => {
    if (shown.length === 0) return;
    const run = () => window.instgrm?.Embeds.process();
    if (window.instgrm) {
      run();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SCRIPT}"]`);
    if (existing) {
      existing.addEventListener('load', run);
      return;
    }
    const script = document.createElement('script');
    script.src = EMBED_SCRIPT;
    script.async = true;
    script.onload = run;
    document.body.appendChild(script);
  }, [shown.length]);

  if (shown.length === 0) return null;

  return (
    <Carousel
      id="reels"
      title={
        <>
          Watch us <span className="hl">print</span>
        </>
      }
      ctaLabel="Follow on Instagram"
      ctaHref={INSTAGRAM_PROFILE || 'https://www.instagram.com/'}
      label="Instagram reels"
    >
      {shown.map((url) => (
        <div className="car-item car-post" key={url}>
          <blockquote
            className="instagram-media"
            data-instagram-permalink={url}
            data-instagram-version="14"
            style={{ margin: 0, width: '100%', maxWidth: 328, minWidth: 0 }}
          >
            <a href={url} target="_blank" rel="noopener noreferrer">
              Watch this reel on Instagram
            </a>
          </blockquote>
        </div>
      ))}
    </Carousel>
  );
}
