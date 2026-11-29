import type { Metadata } from 'next';
import { InfoPage } from '@/components/layout/InfoPage';

export const metadata: Metadata = { title: 'Returns and warranty', description: 'Returns, refunds and warranty for Akrinity 3d prints.' };

export default function Returns() {
  return (
    <InfoPage
      title="Returns and warranty"
      intro="If something arrives damaged, wrong or faulty, we make it right. Here is how it works."
      image={{ src: '/images/about/returns.svg', alt: 'A customer photographs a damaged print and the studio replies within 24 hours with a new print or a refund' }}
      sections={[
        { heading: 'Ready-made items', paragraphs: ['Return window: 2 days from delivery, for items unused and in original packing.', 'The reverse shipping charge is deducted from your refund. You do not pay it if the item arrived damaged, faulty or wrong.'] },
        { heading: 'Made-to-order and personalised items', paragraphs: ['Not returnable for change of mind. If the part is faulty, damaged in transit, or differs from the approved quote, we reprint or refund.'] },
        { heading: 'Damage and faults', paragraphs: ['Send photos within 2 days of delivery. We respond within 24 hours.'] },
        { heading: 'Warranty', paragraphs: ['Printing faults are covered. Damage from misuse is not covered.'] },
      ]}
    />
  );
}
