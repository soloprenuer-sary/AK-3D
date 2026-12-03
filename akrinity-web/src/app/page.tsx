import { Hero } from '@/components/home/Hero';
import { PrintingNow } from '@/components/home/PrintingNow';
import { StatsStrip } from '@/components/home/StatsStrip';
import { Statement } from '@/components/home/Statement';
import { CategoryTiles } from '@/components/home/CategoryTiles';
import { CustomBanner } from '@/components/home/CustomBanner';
import { BestSellers } from '@/components/home/BestSellers';
import { ProcessSteps } from '@/components/home/ProcessSteps';
import { Materials } from '@/components/home/Materials';
import { SelectedWork } from '@/components/home/SelectedWork';
import { FinalCta } from '@/components/home/FinalCta';
import { KnowledgeHub } from '@/components/home/KnowledgeHub';
import { ReelsStrip } from '@/components/home/ReelsStrip';

import type { Metadata } from 'next';
import { getListGuides, getListProducts } from '@/lib/catalogue';

/** Pages are rebuilt in the background at most once a minute, so WordPress edits appear without a deploy. */
export const revalidate = 60;

/**
 * The home page's own address, so search engines are not sent to "/index". "max-image-preview:none" asks
 * Google to show no picture beside the home page result (it had picked a product photo), so only the
 * site name and logo (favicon) appear. Google decides in the end and takes a few weeks to refresh.
 */
export const metadata: Metadata = {
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, 'max-image-preview': 'none' },
};

export default async function HomePage() {
  const [guides, products] = await Promise.all([getListGuides(), getListProducts()]);
  return (
    <main id="main">
      <Hero />
      <PrintingNow />
      <StatsStrip />
      <Statement />
      <CategoryTiles />
      <CustomBanner />
      <BestSellers products={products} />
      <ReelsStrip />
      <ProcessSteps />
      <Materials />
      <KnowledgeHub guides={guides} />
      <SelectedWork products={products} />
      <FinalCta />
    </main>
  );
}
