import hotelCourtyardImg from '../assets/hotel-courtyard.jpg';
import natureRetreatImg from '../assets/stays/nature-retreat.jpg';
import cityBoutiqueImg from '../assets/stays/city-boutique.jpg';

export const HOTEL_PROMO_CONTENT = {
  eyebrow: 'Curated Stays',
  heading: 'Where you stay shapes',
  headingAccent: 'how a place feels',
  description:
    'YatraNext pairs each route with carefully chosen hotels, restored courtyard havelis, and quiet regional retreats—selected for comfort, location, and dependable hospitality.',
  stayCategories: [
    {
      id: 'heritage',
      label: 'Heritage Stays',
      title: 'Restored Havelis & Palace Courtyards',
      summary:
        'Character-rich properties in historic quarters across Rajasthan, Madhya Pradesh, and coastal heritage towns.',
      highlights: [
        'Locally rooted architecture and quiet courtyards',
        'Convenient access to historic walking districts',
      ],
      image: hotelCourtyardImg,
      imageAlt: 'Quiet heritage courtyard with arched colonnades, greenery, and water garden in Udaipur',
      imageCaption: 'Heritage courtyard setting, Udaipur',
    },
    {
      id: 'retreats',
      label: 'Nature Retreats',
      title: 'Hillside Bungalows & Backwater Lodges',
      summary:
        'Calm plantation stays, mountain lodges, and riverside retreats suited to slower multi-night itineraries.',
      highlights: [
        'Scenic settings away from crowded highway corridors',
        'Suited for couples, families, and small groups',
      ],
      image: natureRetreatImg,
      imageAlt: 'Traditional timber-roofed Kerala lakeside retreat surrounded by tropical greenery in Kumarakom',
      imageCaption: 'Backwater lodge architecture, Kumarakom',
    },
    {
      id: 'transit',
      label: 'City & Transit',
      title: 'Dependable Urban & Classic City Hotels',
      summary:
        'Clean, well-located city stays for arrival nights, early rail departures, and seamless multi-leg connections.',
      highlights: [
        'Practical locations near transit hubs and cultural districts',
        'Clear check-in coordination and breakfast options',
      ],
      image: cityBoutiqueImg,
      imageAlt: 'Manicured garden courtyard and classic facade at a historic city hotel in Jaipur',
      imageCaption: 'Classic city courtyard hotel, Jaipur',
    },
  ],
  ctaLabel: 'Request stay options',
  sampleNote: 'Specific property recommendations are tailored per route and comfort tier.',
};
