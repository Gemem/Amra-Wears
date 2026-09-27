export interface LookbookEntry {
  id: string;
  title: string;
  season: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  caption: string;
  quote?: string;
  details: string;
}

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'editorial-01',
    title: 'The Architecture of Drape',
    season: 'Vol. 01 / Core Atelier',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    aspect: 'tall',
    caption: 'Exploration of tension, fluidity, and tailored silhouettes against natural linen tones.',
    quote: '"Garments should not just be worn; they should exist in harmony with how you move."',
    details: 'Hand-pleated raw silk ensemble, sculpted darts, French seam construction.'
  },
  {
    id: 'editorial-02',
    title: 'Precision in Shadow',
    season: 'Vol. 01 / Core Atelier',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
    aspect: 'portrait',
    caption: 'Sharp shoulder line juxtaposed with cascading bias-cut panels.',
    quote: '"Elegance is the elimination of the unnecessary."',
    details: 'Heavyweight double-faced wool blazer with hand-stitched pick lapels.'
  },
  {
    id: 'editorial-03',
    title: 'Raw Flax & Summer Light',
    season: 'Vol. 02 / Warm Horizons',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    aspect: 'landscape',
    caption: 'Bespoke co-ord set capturing the sun-drenched texture of organic flax.',
    quote: '"Crafted with patient hands, designed for timeless presence."',
    details: 'Unstructured stone-washed waistcoat with pleated wide-leg trousers.'
  },
  {
    id: 'editorial-04',
    title: 'The Evening Silhouette',
    season: 'Vol. 03 / Nocturne',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
    aspect: 'tall',
    caption: 'Subtle luster of mulberry silk under golden twilight.',
    quote: '"Confidence is a quiet silhouette that speaks with effortless clarity."',
    details: 'Custom bias-cut evening gown with cowl back and floor-sweeping sweep.'
  },
  {
    id: 'editorial-05',
    title: 'Atelier Studies: In-House Tailoring',
    season: 'Atelier Archive',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
    aspect: 'landscape',
    caption: 'Every pattern drafted by hand on the cutting table. Measurements translated into art.',
    details: 'Pattern drafting, muslin fitting, shears, tailor chalk, and canvas interlining.'
  },
  {
    id: 'editorial-06',
    title: 'Modern Minimalist Column',
    season: 'Vol. 01 / Core Atelier',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80',
    aspect: 'portrait',
    caption: 'Architectural column lines and clean hemlines that command attention with restraint.',
    quote: '"Quality is remembered long after the season ends."',
    details: 'Structured wool-blend column dress with blind hand-finished hems.'
  }
];
