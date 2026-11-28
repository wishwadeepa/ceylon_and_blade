import type { ProductCategory, ProductItem } from './types';

export const productCategories: ProductCategory[] = [
  'Hair Styling',
  'Beard Care',
  'Tools',
  'Gift Sets',
];

export const productsData: ProductItem[] = [
  {
    id: 'prod-matte-clay',
    slug: 'colombo-matte-volcanic-clay',
    category: 'Hair Styling',
    name: 'Colombo Matte Volcanic Clay',
    volumeLabel: '100 g · Refillable Aluminum Tin',
    description:
      'Dry, pliable hold formulated for tropical humidity. Builds natural texture and volume without shine or residue.',
    priceLkr: 4800,
    imageUrl: '/images/product_matte_clay_1795771835236.jpg',
    imageAlt: 'Matte espresso aluminum jar of Colombo Matte Volcanic Clay with walnut lid on travertine stone',
    inStock: true,
  },
  {
    id: 'prod-beard-oil',
    slug: 'kandy-cedar-cinnamon-beard-oil',
    category: 'Beard Care',
    name: 'Kandy Cedar & Cinnamon Beard Oil',
    volumeLabel: '30 ml · Amber Dropper',
    description:
      'Cold-pressed jojoba and sweet almond oil infused with subtle Ceylon cinnamon bark, atlas cedar, and wild vetiver.',
    priceLkr: 4200,
    imageUrl: '/images/product_beard_oil_1795771835523.jpg',
    imageAlt: 'Amber glass dropper bottle of Kandy Cedar and Cinnamon Beard Oil on warm travertine stone',
    inStock: true,
  },
  {
    id: 'prod-salt-tonic',
    slug: 'indian-ocean-sea-salt-tonic',
    category: 'Hair Styling',
    name: 'Indian Ocean Sea Salt Texture Tonic',
    volumeLabel: '150 ml · Smoked Glass Mist',
    description:
      'Lightweight pre-styler combining mineral sea salt with aloe and bergamot for effortless movement and blow-dry control.',
    priceLkr: 3900,
    imageUrl: '/images/product_salt_tonic_1795771837506.jpg',
    imageAlt: 'Smoked amber glass spray bottle of Sea Salt Grooming Tonic on stone ledge',
    inStock: true,
  },
  {
    id: 'prod-horn-comb',
    slug: 'hand-carved-horn-pocket-comb',
    category: 'Tools',
    name: 'Hand-Carved Horn Pocket Comb',
    volumeLabel: '14 cm · Dual Tooth Pitch',
    description:
      'Static-free carved horn comb engineered to glide cleanly through thick hair and beards without snagging.',
    priceLkr: 3200,
    imageUrl: '/images/product_horn_comb_1795771841917.jpg',
    imageAlt: 'Hand-carved dark horn pocket comb resting on folded ivory linen next to brass shears',
    inStock: true,
  },
  {
    id: 'prod-apothecary-trio',
    slug: 'ceylon-apothecary-travel-trio',
    category: 'Gift Sets',
    name: 'Ceylon Apothecary Travel Trio',
    volumeLabel: 'Clay + Beard Oil + Horn Comb',
    description:
      'Our three daily studio essentials packed together for home counters or weekend travel down the southern coast.',
    priceLkr: 10800,
    imageUrl: '/images/grooming_apothecary_line_1795771808391.jpg',
    imageAlt: 'Complete Ceylon Apothecary Travel Trio of amber beard oil, matte clay jar, and horn comb',
    inStock: true,
  },
];
