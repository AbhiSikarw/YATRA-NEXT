import ladakhNubraImg from '../assets/packages/ladakh-nubra.jpg';
import rajasthanHeritageImg from '../assets/packages/rajasthan-heritage.jpg';
import keralaHillsImg from '../assets/packages/kerala-hills.jpg';
import meghalayaDawkiImg from '../assets/packages/meghalaya-dawki.jpg';
import coorgHillsImg from '../assets/packages/coorg-hills.jpg';
import fortKochiImg from '../assets/packages/fort-kochi.jpg';

export const CUSTOMIZER_OPTIONS = {
  stayTiers: [
    {
      id: 'standard',
      label: 'Standard Comfort',
      description: 'Clean, well-located hotels and verified local stays.',
    },
    {
      id: 'boutique',
      label: 'Boutique & Heritage',
      description: 'Character homestays, restored havelis, and scenic lodges.',
    },
    {
      id: 'premium',
      label: 'Premium Retreats',
      description: 'Handpicked luxury resorts and private-view suites.',
    },
  ],
  paceOptions: [
    {
      id: 'relaxed',
      label: 'Relaxed',
      description: 'Longer halts, slower mornings, and lighter transit.',
    },
    {
      id: 'balanced',
      label: 'Balanced',
      description: 'Full curated route highlights with comfortable rest time.',
    },
  ],
  travelerOptions: [
    '1 Traveler',
    '2 Travelers',
    '3 Travelers',
    '4 Travelers',
    '5+ Group',
  ],
};

export const PACKAGES_SECTION_CONTENT = {
  eyebrow: 'Curated Itineraries',
  heading: 'Featured Travel',
  headingAccent: 'Packages',
  subheading:
    'Sample multi-day routes structured for unhurried travel across India. Every itinerary can be adapted to your dates and pace.',
  packages: [
    {
      id: 'ladakh-circuit',
      title: 'Leh, Nubra & Pangong Circuit',
      category: 'Himalayan Circuit',
      duration: '7 Days / 6 Nights',
      route: 'Leh → Nubra Valley → Pangong Tso',
      searchLabel: 'Leh & Ladakh',
      summary:
        'A measured high-altitude itinerary built with proper acclimatization days across Ladakh’s valleys and lakes.',
      highlights: [
        'Acclimatization-first pacing in Leh',
        'Private vehicle across Khardung La',
        'Handpicked mountain lodges & camps',
      ],
      sampleDays: [
        { days: 'Days 1–2', detail: 'Arrival in Leh, rest and gentle local heritage walks.' },
        { days: 'Days 3–4', detail: 'Cross Khardung La into Nubra Valley sand dunes and monasteries.' },
        { days: 'Days 5–7', detail: 'Day by Pangong Tso, return over Chang La, and departure.' },
      ],
      image: ladakhNubraImg,
      imageAlt: 'Mountain peaks reflecting in calm waters in Nubra Valley, Ladakh',
    },
    {
      id: 'rajasthan-heritage',
      title: 'Jaipur & Udaipur Heritage Trail',
      category: 'Heritage & Culture',
      duration: '5 Days / 4 Nights',
      route: 'Jaipur → Pushkar → Udaipur',
      searchLabel: 'Udaipur, Rajasthan',
      summary:
        'Explore Rajasthan’s hilltop forts, quiet courtyard havelis, and lakeside palaces without rushed transfers.',
      highlights: [
        'Heritage haveli & boutique stays',
        'Guided walks in Jaipur and Udaipur',
        'Private intercity road transfers',
      ],
      sampleDays: [
        { days: 'Days 1–2', detail: 'Amber Fort, old city architecture, and local crafts in Jaipur.' },
        { days: 'Day 3', detail: 'Scenic drive via Pushkar to the lakes of Udaipur.' },
        { days: 'Days 4–5', detail: 'City Palace, Lake Pichola sunset boat ride, and departure.' },
      ],
      image: rajasthanHeritageImg,
      imageAlt: 'Amber Fort overlooking Maota Lake in Jaipur, Rajasthan',
    },
    {
      id: 'kerala-hills-backwaters',
      title: 'Munnar Tea Hills & Alleppey',
      category: 'Hills & Backwaters',
      duration: '6 Days / 5 Nights',
      route: 'Kochi → Munnar → Alleppey',
      searchLabel: 'Alleppey & Munnar, Kerala',
      summary:
        'Pair cool misty tea estates in the Western Ghats with an unhurried overnight stay along Kerala’s backwaters.',
      highlights: [
        'Hillside plantation stays in Munnar',
        'Private houseboat cruise in Alleppey',
        'Airport pickup and drop from Kochi',
      ],
      sampleDays: [
        { days: 'Days 1–3', detail: 'Arrival in Kochi and hillside drives through Munnar tea gardens.' },
        { days: 'Days 4–5', detail: 'Descend to Alleppey for calm canal cruising and village walks.' },
        { days: 'Day 6', detail: 'Morning transfer back to Kochi for onward departure.' },
      ],
      image: keralaHillsImg,
      imageAlt: 'Green tea plantations across the hills of Munnar, Kerala',
    },
    {
      id: 'meghalaya-rivers',
      title: 'Shillong, Sohra & Dawki Trail',
      category: 'Northeast Nature',
      duration: '5 Days / 4 Nights',
      route: 'Guwahati → Shillong → Sohra → Dawki',
      searchLabel: 'Sohra & Shillong, Meghalaya',
      summary:
        'Discover Meghalaya’s misty limestone plateaus, canyon waterfalls, and the emerald waters of the Umngot River.',
      highlights: [
        'Boutique hill stays in Shillong & Sohra',
        'Calm morning boat ride at Dawki',
        'Dedicated local driver throughout the route',
      ],
      sampleDays: [
        { days: 'Days 1–2', detail: 'Guwahati arrival, Umiam Lake stop, and Shillong hill walks.' },
        { days: 'Days 3–4', detail: 'Sohra waterfalls, Mawlynnong village, and Umngot River at Dawki.' },
        { days: 'Day 5', detail: 'Return scenic drive to Guwahati airport.' },
      ],
      image: meghalayaDawkiImg,
      imageAlt: 'Wooden boat gliding over clear green waters of the Umngot River in Dawki, Meghalaya',
    },
    {
      id: 'coorg-highlands',
      title: 'Coorg Coffee Estates & Trails',
      category: 'Western Ghats',
      duration: '4 Days / 3 Nights',
      route: 'Bengaluru → Madikeri → Coorg Hills',
      searchLabel: 'Coorg, Karnataka',
      summary:
        'Spend quiet mornings amid shaded coffee plantations, misty shola grasslands, and Kodava heritage homestays.',
      highlights: [
        'Estate bungalow & homestay stays',
        'Guided plantation walk and viewpoints',
        'Comfortable road transfer from Bengaluru',
      ],
      sampleDays: [
        { days: 'Day 1', detail: 'Morning drive from Bengaluru and check into a coffee estate stay.' },
        { days: 'Days 2–3', detail: 'Misty ridge viewpoints, estate walks, and local Kodava cuisine.' },
        { days: 'Day 4', detail: 'Unhurried breakfast and return drive to Bengaluru.' },
      ],
      image: coorgHillsImg,
      imageAlt: 'Lush green mountain slopes and mist in the Coorg highlands, Karnataka',
    },
    {
      id: 'fort-kochi-coast',
      title: 'Fort Kochi & Malabar Coastline',
      category: 'Coastal Heritage',
      duration: '4 Days / 3 Nights',
      route: 'Fort Kochi → Marari Coast',
      searchLabel: 'Fort Kochi, Kerala',
      summary:
        'Walk historic spice-trade lanes in Fort Kochi before unwinding along quiet palm-fringed Malabar beaches.',
      highlights: [
        'Heritage courtyard stay in Fort Kochi',
        'Guided walking tour of historic quarters',
        'Relaxed coastal nights near Mararikulam',
      ],
      sampleDays: [
        { days: 'Days 1–2', detail: 'Chinese fishing nets, colonial lanes, and spice warehouses in Kochi.' },
        { days: 'Day 3', detail: 'Short coastal drive south for quiet beach time.' },
        { days: 'Day 4', detail: 'Morning transfer to Kochi airport for onward travel.' },
      ],
      image: fortKochiImg,
      imageAlt: 'Traditional Chinese fishing nets along the waterfront at Fort Kochi, Kerala',
    },
  ],
};
