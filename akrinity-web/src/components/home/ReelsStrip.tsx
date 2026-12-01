import { Carousel } from '@/components/ui/Carousel';
import { INSTAGRAM_PROFILE, REELS } from '@/lib/reels';

/** Instagram reels in a slider. Each card opens its reel on Instagram. Nothing is shown while the list is empty. */
export function ReelsStrip() {
  const shown = REELS.slice(0, 24);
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
      ctaHref={INSTAGRAM_PROFILE}
      label="Instagram reels"
    >
      {shown.map((r, i) => (
        <div className="car-item car-post" key={r.url}>
          <a className="reel-card" href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch reel ${i + 1} on Instagram: ${r.caption}`}>
            <span className="reel-play" aria-hidden="true">▶</span>
            <span className="reel-cap">{r.caption}</span>
            <span className="reel-go">Watch on Instagram →</span>
          </a>
        </div>
      ))}
    </Carousel>
  );
}
