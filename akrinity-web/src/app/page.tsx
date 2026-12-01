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

import { getListGuides, getListProducts } from '@/lib/catalogue';

/** Pages are rebuilt in the background at most once a minute, so WordPress edits appear without a deploy. */
export const revalidate = 60;

/** The home page's own address, so search engines are not sent to "/index". */
export const metadata = { alternates: { canonical: '/' } };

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
