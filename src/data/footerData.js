import { COMPANY_CONTACT } from '../utils/contactLinks';

export const FOOTER_CONTENT = {
  brand: {
    name: 'YatraNext',
    tagline: 'Explore More. Travel Better.',
    description:
      'Curated Indian travel itineraries, thoughtful hospitality pairings, and clear trip planning designed around how you travel.',
  },
  company: {
    legalName: 'YATRANEXT PRIVATE LIMITED',
    cin: 'U52291HR2026PTC149711',
    phone: COMPANY_CONTACT.phone,
    phoneHref: COMPANY_CONTACT.phoneHref,
    email: COMPANY_CONTACT.email,
    addressLines: [
      '317A, Tower B, Spaze-1, Tech Park,',
      'Gurgaon, Haryana, India – 122018.',
    ],
  },
  quickLinks: [
    { label: 'Travel Routes', href: '/travel' },
    { label: 'Search Trips', href: '/search', sectionId: 'search' },
    { label: 'Popular Destinations', href: '/destinations', sectionId: 'destinations' },
    { label: 'Travel Packages', href: '/packages', sectionId: 'packages' },
    { label: 'Why YatraNext', href: '/why-yatranext', sectionId: 'why-yatranext' },
    { label: 'Curated Stays', href: '/hotels', sectionId: 'hotels' },
    { label: 'AI Trip Planner', href: '/trip-planner', sectionId: 'trip-planner' },
    { label: 'Guest Reviews', href: '/reviews', sectionId: 'testimonials' },
  ],
  copyrightYear: 2026,
};
