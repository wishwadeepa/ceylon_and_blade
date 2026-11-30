export type ServiceCategory = 'Haircuts' | 'Beard & Shave' | 'Grooming Rituals';

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategory;
  name: string;
  description: string;
  durationMinutes: number;
  priceLkr: number;
  featured: boolean;
}

export interface BarberProfile {
  id: string;
  slug: string;
  name: string;
  firstName: string;
  role: string;
  experienceYears: number;
  specialties: string[];
  bio: string;
  portraitUrl: string;
  portraitAlt: string;
  workingDays: number[]; // 0 = Sun, 1 = Mon, ..., 6 = Sat
}

export type ProductCategory = 'Hair Styling' | 'Beard Care' | 'Tools' | 'Gift Sets';

export interface ProductItem {
  id: string;
  slug: string;
  category: ProductCategory;
  name: string;
  volumeLabel: string;
  description: string;
  priceLkr: number;
  imageUrl: string;
  imageAlt: string;
  inStock: boolean;
}

export interface OpeningHoursRow {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface HeroConfig {
  locationLabel: string;
  headline: string;
  supportingText: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  mediaType: 'image' | 'video';
  imageSrc: string;
  imageAlt: string;
  videoSrc?: string;
  objectPositionDesktop: string;
  objectPositionMobile: string;
  overlayOpacity: number;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SalonConfig {
  brandName: string;
  shortMark: string;
  tagline: string;
  cityLabel: string;
  neighborhood: string;
  addressLines: string[];
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  mapLink: string;
  coordinatesLabel: string;
  openingHours: OpeningHoursRow[];
  navLinks: NavLinkItem[];
  hero: HeroConfig;
  theme: {
    espressoBg: string;
    roastSurface: string;
    ivoryBg: string;
    paperSurface: string;
    copperAccent: string;
  };
}

export interface TimeSlot {
  time: string;
  endTime: string;
  availableWindowMinutes: number;
  period: 'Morning' | 'Afternoon' | 'Evening';
  available: boolean;
}

