import type { ServiceCategory, ServiceItem } from './types';

export const serviceCategories: ServiceCategory[] = [
  'Haircuts',
  'Beard & Shave',
  'Grooming Rituals',
];

export const servicesData: ServiceItem[] = [
  {
    id: 'svc-tailored-cut',
    slug: 'tailored-clipper-scissor-cut',
    category: 'Haircuts',
    name: 'Tailored Clipper & Scissor Cut',
    description:
      'Consultation, precision scissor-over-comb shaping, clean taper neck finish, warm towel press, and light styling.',
    durationMinutes: 45,
    priceLkr: 4500,
    featured: true,
  },
  {
    id: 'svc-skin-fade',
    slug: 'skin-fade-taper-finish',
    category: 'Haircuts',
    name: 'Skin Fade & Taper Finish',
    description:
      'Seamless zero-guard or foil-shaver gradient blended smoothly into textured crown length with razor-edged contours.',
    durationMinutes: 50,
    priceLkr: 5200,
    featured: true,
  },
  {
    id: 'svc-scissor-sculpt',
    slug: 'long-hair-scissor-sculpt',
    category: 'Haircuts',
    name: 'Long Hair & Scissor Sculpt',
    description:
      'All-scissor architectural layering built for natural movement, weight balance, and effortless grow-out between visits.',
    durationMinutes: 60,
    priceLkr: 5800,
    featured: false,
  },
  {
    id: 'svc-hot-towel-shave',
    slug: 'hot-towel-straight-razor-shave',
    category: 'Beard & Shave',
    name: 'Classic Hot-Towel Straight Razor Shave',
    description:
      'Three-towel eucalyptus steam prep, whipped sandalwood lather, two-pass straight-razor shave, and chilled alum stone finish.',
    durationMinutes: 40,
    priceLkr: 3800,
    featured: true,
  },
  {
    id: 'svc-beard-architecture',
    slug: 'beard-architecture-conditioning',
    category: 'Beard & Shave',
    name: 'Beard Architecture & Cedar Conditioning',
    description:
      'Graduated length sculpting, crisp cheek and jaw line definition with straight razor, and warm Kandy cedarwood oil infusion.',
    durationMinutes: 35,
    priceLkr: 3400,
    featured: false,
  },
  {
    id: 'svc-express-tidy',
    slug: 'express-neck-lineup-tidy',
    category: 'Beard & Shave',
    name: 'Express Neck & Line-Up Tidy',
    description:
      'Focused maintenance around sideburns, hairline perimeter, and neck taper for crisp presentation mid-week.',
    durationMinutes: 20,
    priceLkr: 1900,
    featured: false,
  },
  {
    id: 'svc-ceylon-ritual',
    slug: 'the-ceylon-ritual',
    category: 'Grooming Rituals',
    name: 'The Ceylon Ritual',
    description:
      'Full tailored haircut paired with our three-towel straight-razor beard sculpt, invigorating scalp massage, and tonic finish.',
    durationMinutes: 85,
    priceLkr: 7900,
    featured: true,
  },
  {
    id: 'svc-scalp-detox',
    slug: 'charcoal-scalp-detox-steam',
    category: 'Grooming Rituals',
    name: 'Charcoal Scalp Detox & Steam Towel',
    description:
      'Activated bamboo charcoal cleanse, pressure-point scalp work, and cool rosemary mist designed for humid Colombo days.',
    durationMinutes: 35,
    priceLkr: 3600,
    featured: false,
  },
];
