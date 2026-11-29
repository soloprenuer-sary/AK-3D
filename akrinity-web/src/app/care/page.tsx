import type { Metadata } from 'next';
import { InfoPage } from '@/components/layout/InfoPage';
import { StudioSlider } from '@/components/layout/StudioSlider';

export const metadata: Metadata = {
  title: 'Care and safety',
  description: 'How to clean and care for your prints, and what they are and are not safe for.',
};

/** One picture and care note for each material. The facts match the material guides and the cards below. */
const MATERIALS = [
  {
    src: '/images/about/care-pla.svg',
    alt: 'A PLA filament spool beside a vase, a planter and a desk ornament',
    caption:
      'PLA / PLA+: best for indoor decor. Wash with mild soap without soaking, and keep it out of hot cars and direct sun.',
  },
  {
    src: '/images/about/care-petg.svg',
    alt: 'A PETG filament spool beside a bracket, a clip and a storage holder',
    caption:
      'PETG: tougher, for parts that get used, with better heat and moisture resistance than PLA. For long strong sun, choose ASA.',
  },
  {
    src: '/images/about/care-abs-asa.svg',
    alt: 'An ABS or ASA filament spool beside a gear and an outdoor bracket in the sun',
    caption: 'ABS / ASA: handles heat and impact. For outdoor parts, choose ASA.',
  },
  {
    src: '/images/about/care-resin.svg',
    alt: 'A bottle of resin beside a detailed miniature figure, a die and a ring',
    caption:
      'Resin: very fine detail but more brittle. Handle gently, do not soak, and keep it out of hot cars and direct sun.',
  },
];

export default function CarePage() {
  return (
    <InfoPage
      title="Care and safety"
      intro="A few simple steps keep your print looking good. Read the safety notes before you use a piece."
      media={<StudioSlider slides={MATERIALS} label="Care for each material" eager />}
      sections={[
        {
          heading: 'Cleaning',
          paragraphs: [
            'Dust with a soft dry cloth. Wash with warm water and mild soap, then dry fully. Do not soak PLA or resin prints for long periods.',
          ],
        },
        {
          heading: 'Heat and sun',
          paragraphs: [
            'Keep PLA and resin prints out of hot cars and direct sun. For outdoor parts, choose ASA, and check the material guide first.',
          ],
        },
        {
          heading: 'Load and handling',
          paragraphs: [
            'Printed parts are strong for their purpose, not for everything. Do not hang heavy loads on decor pieces, and handle resin parts gently because they are more brittle.',
          ],
        },
        {
          heading: 'Kitchen items are not for food',
          paragraphs: [
            'Egg trays, spoon holders and knife holders are for holding objects, not food. Do not store food or drink in a printed part, and do not use it to serve food.',
          ],
        },
        {
          heading: 'Electrical and lamp parts',
          paragraphs: [
            'Lamp shades and light covers are decorative. Use only the bulb or LED size recommended in the product description, and keep any printed part away from the heat of the bulb.',
          ],
        },
      ]}
    />
  );
}
