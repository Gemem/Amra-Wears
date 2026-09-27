export interface Product {
  id: string;
  name: string;
  category: 'Dresses' | 'Sets' | 'Tops' | 'Skirts' | 'Custom Designs';
  tagline: string;
  featured: boolean;
  description: string;
  fabric: string;
  availableSizes: string[];
  availableColors: { name: string; hex: string }[];
  customizationOptions: string[];
  images: {
    primary: string;
    detail: string;
    alternate: string;
  };
}

export const PRODUCTS: Product[] = [
  {
    id: 'the-astrid-draped-gown',
    name: 'The Astrid Draped Gown',
    category: 'Dresses',
    tagline: 'Sculptural silhouette with delicate cowl neckline and bias-cut drape.',
    featured: true,
    description: '[PRODUCT DESCRIPTION] Handcrafted with a fluid, liquid drape silhouette. Designed to contour seamlessly while allowing effortless movement, featuring hand-finished rolled hems and an open low back.',
    fabric: '[FABRIC DETAILS] Premium heavyweight silk crepe & double-faced satin lining.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Noir', hex: '#111111' },
      { name: 'Oyster Pearl', hex: '#EBE7DF' },
      { name: 'Espresso', hex: '#3B2F2F' },
      { name: 'Custom Dye', hex: '#C5A880' }
    ],
    customizationOptions: [
      'Tailored bust and waist measurements',
      'Train length adjustment (Floor length, Sweep train, or Evening puddle)',
      'Neckline depth and strap width modification',
      'Bespoke color matching upon request'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-aurelia-linen-set',
    name: 'The Aurelia Linen Co-ord Set',
    category: 'Sets',
    tagline: 'Tailored relaxed waistcoat paired with high-waist palazzo trousers.',
    featured: true,
    description: '[PRODUCT DESCRIPTION] An effortless celebration of summer tailoring. Features sharp peak lapels on an unstructured waistcoat, paired with pleated fluid trousers with deep slant pockets and french seams.',
    fabric: '[FABRIC DETAILS] 100% European stone-washed flax linen with organic cotton binding.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Sand Dune', hex: '#D7C7B0' },
      { name: 'Crisp Chalk', hex: '#F9F7F3' },
      { name: 'Sage Leaf', hex: '#87917E' },
      { name: 'Midnight', hex: '#1C1F2B' }
    ],
    customizationOptions: [
      'Trouser inseam tailored to your exact height & shoe heel',
      'Waistband adjustment (elasticated back or classic tailored hook-and-bar)',
      'Option for sleeves on waistcoat or back welt details',
      'Fabric weight substitution for winter wool or summer silk-linen'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-mara-asymmetric-top',
    name: 'The Mara Asymmetric Top',
    category: 'Tops',
    tagline: 'Architectural one-shoulder blouse with draped pleat accents.',
    featured: true,
    description: '[PRODUCT DESCRIPTION] A study in modern minimalism. One sculpted cape-effect shoulder cascades into an organic hemline. Concealed side zip closure with delicate blind hem finishing.',
    fabric: '[FABRIC DETAILS] Crisp structured poplin cotton with slight elastane for tailored comfort.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Pure Chalk', hex: '#FAFAFA' },
      { name: 'Charcoal Black', hex: '#1B1B1B' },
      { name: 'Warm Terracotta', hex: '#9E5D43' }
    ],
    customizationOptions: [
      'Left or right shoulder configuration preference',
      'Cropped or hip-length hemline variation',
      'Bust dart positioning for customized bust contours'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-vivienne-pleated-maxi-skirt',
    name: 'The Vivienne Column Maxi Skirt',
    category: 'Skirts',
    tagline: 'High-waisted elongated column silhouette with knife pleats and front slit.',
    featured: true,
    description: '[PRODUCT DESCRIPTION] Impeccably cut column skirt creating a flattering elongated line. Features hand-pressed architectural pleats, silk lining, and discreet in-seam pockets.',
    fabric: '[FABRIC DETAILS] Virgin wool twill blend with silk habitai lining.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Camel Tan', hex: '#B59468' },
      { name: 'Onyx', hex: '#181818' },
      { name: 'Ivory Cream', hex: '#F0ECE1' }
    ],
    customizationOptions: [
      'Custom waist-to-hem length matching exact footwear preference',
      'Slit height modification (discreet walk slit or high fashion side slit)',
      'Lining option for trans-seasonal wear'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-paloma-sculpted-blazer',
    name: 'The Paloma Sculpted Blazer',
    category: 'Custom Designs',
    tagline: 'Modern cinched-waist tailoring with padded shoulders and contrast horn buttons.',
    featured: true,
    description: '[PRODUCT DESCRIPTION] An homage to classic couture tailoring reimagined for the modern wardrobe. Sculpted hourglass silhouette, hand-canvassed chest piece, hand-stitched lapels, and functional button cuffs.',
    fabric: '[FABRIC DETAILS] Italian fine wool gabardine with cupro breathable lining.',
    availableSizes: ['Custom Measurements Recommended', 'XS', 'S', 'M', 'L'],
    availableColors: [
      { name: 'Ebony', hex: '#121212' },
      { name: 'Bone White', hex: '#F7F4EE' },
      { name: 'Olive Drab', hex: '#595B4C' }
    ],
    customizationOptions: [
      'Full bespoke pattern drafting from client measurement profile',
      'Single or double-breasted closure configuration',
      'Custom monogram embroidery inside inner breast pocket',
      'Button material selection (natural horn, mother-of-pearl, fabric covered)'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-seraphina-slip-dress',
    name: 'The Seraphina Bias Slip Dress',
    category: 'Dresses',
    tagline: 'Sensual minimalism cut on the bias for an effortless second-skin drape.',
    featured: true,
    description: '[PRODUCT DESCRIPTION] Refined 90s minimalism re-engineered. Features ultra-fine rouleau straps, subtle French darting at the bust, and a whisper-light baby rolled hem.',
    fabric: '[FABRIC DETAILS] 22-momme pure mulberry silk charmeuse.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Champagne Glow', hex: '#E7D5BA' },
      { name: 'Midnight Ink', hex: '#141824' },
      { name: 'Rosewater', hex: '#D8B8B0' },
      { name: 'Olive Bronze', hex: '#635940' }
    ],
    customizationOptions: [
      'Adjustable strap length or criss-cross back design',
      'Midi or floor sweeping hemline length',
      'Option for cowl neck or straight square neckline'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-helena-linen-vest',
    name: 'The Helena Cropped Tailored Vest',
    category: 'Tops',
    tagline: 'Modern pointed-hem vest with sculpted darts and welt pocket details.',
    featured: false,
    description: '[PRODUCT DESCRIPTION] Sharp, structured, and versatile. Can be styled solo against bare skin or layered over a crisp collared poplin shirt. Features horn buttons and back cinch strap.',
    fabric: '[FABRIC DETAILS] Heavyweight organic textured linen & viscose blend.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Alabaster', hex: '#F2EEE9' },
      { name: 'Onyx', hex: '#171717' },
      { name: 'Taupe Sand', hex: '#B8A898' }
    ],
    customizationOptions: [
      'Neckline drop and point sharpness customization',
      'Back adjustment buckle style',
      'Sleeveless or mini cap-sleeve variation'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80'
    }
  },
  {
    id: 'the-olympia-wrap-skirt',
    name: 'The Olympia Asymmetric Wrap Skirt',
    category: 'Skirts',
    tagline: 'Dramatic drape skirt with architectural tie closure and cascade hem.',
    featured: false,
    description: '[PRODUCT DESCRIPTION] Designed to create dramatic movement with every stride. Ties securely at the natural waist with an internal button guard and external sash.',
    fabric: '[FABRIC DETAILS] Fluid tencel twill with a soft peach-skin finish.',
    availableSizes: ['XS', 'S', 'M', 'L', 'Custom Measurements'],
    availableColors: [
      { name: 'Warm Mocha', hex: '#6E5343' },
      { name: 'Ivory', hex: '#FDFBF7' },
      { name: 'Forest Shadow', hex: '#2F3C34' }
    ],
    customizationOptions: [
      'Wrap overlap depth tailored to personal comfort',
      'Length variation from knee-length to floor-grazing',
      'Matching fabric sash or contrast leather belt loops'
    ],
    images: {
      primary: 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1200&q=80',
      detail: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
      alternate: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80'
    }
  }
];
