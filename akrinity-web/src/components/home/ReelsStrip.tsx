import { Carousel } from '@/components/ui/Carousel';
import { INSTAGRAM_PROFILE, REELS } from '@/lib/reels';

const TONES = ['violet', 'orange', 'accent', 'ink'] as const;

/**
 * Instagram reels in a slider. Each tile is a 9:16 poster in brand colours with a play button and
 * the reel's caption; it opens the reel on Instagram. Instagram blocks being shown inside other
 * sites, so no frames are used. If a reel has a `poster` image, that picture is shown instead.
 */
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
      {shown.map((r, i) => {
        const tone = TONES[i % TONES.length];
        return (
          <div className="car-item car-post" key={r.url}>
            <a
              className={`reel-card reel-${tone}`}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch reel ${i + 1} on Instagram: ${r.caption}`}
            >
              {r.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="reel-poster" src={r.poster} alt="" loading="lazy" />
              ) : (
                <span className="reel-stripes" aria-hidden="true" />
              )}
              <span className="reel-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="reel-play" aria-hidden="true">▶</span>
              <span className="reel-body">
                <span className="reel-cap">{r.caption}</span>
                <span className="reel-go">Watch on Instagram ↗</span>
              </span>
            </a>
          </div>
        );
      })}
    </Carousel>
  );
}
