import type { SalonConfig } from './types';

export const salonConfig: SalonConfig = {
  brandName: 'Ceylon & Blade',
  shortMark: 'C&B',
  tagline: 'Modern editorial barbering & apothecary in Colombo.',
  cityLabel: 'Colombo, Sri Lanka',
  neighborhood: 'Cinnamon Gardens · Colombo 07',
  addressLines: [
    'No. 42 Ward Place',
    'Cinnamon Gardens, Colombo 07',
    'Sri Lanka',
  ],
  phoneDisplay: '+94 11 268 4419',
  phoneHref: 'tel:+94112684419',
  whatsappDisplay: '+94 77 268 4419',
  whatsappHref: 'https://wa.me/94772684419?text=Hello%20Ceylon%20%26%20Blade%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
  email: 'appointments@ceylonandblade.lk',
  emailHref: 'mailto:appointments@ceylonandblade.lk',
  mapLink: 'https://maps.google.com/?q=Ward+Place+Colombo+07+Sri+Lanka',
  coordinatesLabel: '6.9147° N, 79.8659° E',
  openingHours: [
    { days: 'Tuesday – Friday', hours: '09:30 – 20:00' },
    { days: 'Saturday', hours: '09:00 – 20:00' },
    { days: 'Sunday', hours: '10:00 – 17:00' },
    { days: 'Monday', hours: 'Closed', isClosed: true },
  ],
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Barbers', href: '/barbers' },
    { label: 'About', href: '/about' },
    { label: 'Shop', href: '/shop' },
    { label: 'Contact', href: '/contact' },
  ],
  hero: {
    locationLabel: 'Colombo, Sri Lanka',
    headline: 'Precision craft for hair and beard.',
    supportingText:
      'Unhurried scissor tailoring, disciplined clipper fades, and steamed hot-towel shaves inside our quiet Ward Place studio.',
    primaryCtaLabel: 'Book Appointment',
    primaryCtaHref: '/book',
    secondaryCtaLabel: 'View Services',
    secondaryCtaHref: '/services',
    mediaType: 'image',
    imageSrc: '/images/hero_barber_clippers_1795771806907.jpg',
    imageAlt:
      'Barber hands finishing a clean tapered haircut with matte black electric clippers and a fine carbon comb',
    objectPositionDesktop: '64% 36%',
    objectPositionMobile: '58% 34%',
    overlayOpacity: 0.56,
  },
  theme: {
    espressoBg: '#17120F',
    roastSurface: '#231B16',
    ivoryBg: '#F7F3EC',
    paperSurface: '#EDE6DA',
    copperAccent: '#B85D32',
  },
};

export const editorialImages = {
  studioInterior: {
    src: '/images/editorial_shop_interior_1795771806772.jpg',
    alt: 'Ceylon & Blade barbershop interior with dark walnut cabinetry, leather barber chair, and travertine counter',
  },
  apothecaryCollection: {
    src: '/images/grooming_apothecary_line_1795771808391.jpg',
    alt: 'Amber glass beard oil bottle, matte espresso hair clay tin, and hand-carved horn comb on warm travertine stone',
  },
};

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-US')}`;
}
