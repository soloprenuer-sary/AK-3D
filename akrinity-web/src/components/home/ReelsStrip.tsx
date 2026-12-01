import { Carousel } from '@/components/ui/Carousel';
import { INSTAGRAM_PROFILE, REELS } from '@/lib/reels';

/** Instagram reels in a slider, each one shown as Instagram's own embed in a frame. Nothing is shown while the list is empty. */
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
          <iframe
            className="reel-frame"
            src={`${r.url}embed/`}
            title={`Instagram reel ${i + 1}: ${r.caption}`}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
            scrolling="no"
          />
        </div>
      ))}
    </Carousel>
  );
}
