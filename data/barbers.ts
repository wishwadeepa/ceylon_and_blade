import type { BarberProfile } from './types';

export const barbersData: BarberProfile[] = [
  {
    id: 'barber-kasun',
    slug: 'kasun-perera',
    name: 'Kasun Perera',
    firstName: 'Kasun',
    role: 'Founder & Master Barber',
    experienceYears: 12,
    specialties: ['Scissor Tailoring', 'Executive Tapers', 'Classic Contours'],
    bio: 'Trained in Colombo and London before opening Ceylon & Blade on Ward Place. Kasun focuses on structured silhouettes that hold their shape weeks after leaving the chair.',
    portraitUrl: '/images/barber_portrait_one_1795771807693.jpg',
    portraitAlt: 'Portrait of master barber Kasun Perera in a dark espresso apron holding barber shears and comb',
    workingDays: [2, 3, 4, 5, 6], // Tue - Sat
  },
  {
    id: 'barber-dinesh',
    slug: 'dinesh-jayawardena',
    name: 'Dinesh Jayawardena',
    firstName: 'Dinesh',
    role: 'Senior Fade Specialist',
    experienceYears: 7,
    specialties: ['Skin Fades', 'Textured Crops', 'Razor Line Work'],
    bio: 'Known across Colombo for seamless clipper gradients and modern textured cuts tailored to dense, humid-climate hair.',
    portraitUrl: '/images/barber_portrait_two_1795771807956.jpg',
    portraitAlt: 'Portrait of senior barber Dinesh Jayawardena in a dark charcoal shirt holding steel barber shears',
    workingDays: [0, 2, 3, 4, 5, 6], // Tue - Sun
  },
  {
    id: 'barber-roshan',
    slug: 'roshan-wijesinghe',
    name: 'Roshan Wijesinghe',
    firstName: 'Roshan',
    role: 'Master Shave & Beard Artisan',
    experienceYears: 10,
    specialties: ['Hot-Towel Shaves', 'Beard Sculpting', 'Scalp Rituals'],
    bio: 'A specialist in traditional straight-razor discipline and unhurried steamed-towel shaves, pairing calm precision with botanical skin prep.',
    portraitUrl: '/images/barber_portrait_three_1795771808569.jpg',
    portraitAlt: 'Portrait of shave artisan Roshan Wijesinghe holding a warm steamed towel and straight razor',
    workingDays: [0, 3, 4, 5, 6], // Wed - Sun
  },
];
