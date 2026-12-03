export const TRIP_PLANNER_CONTENT = {
  eyebrow: 'Smart Itinerary Drafts',
  heading: 'Draft a day-by-day trip outline',
  headingAccent: 'before you book',
  description:
    'Start with a destination, trip length, and preferred daily pace. YatraNext’s planner organizes sensible route stops into a structured draft you can adjust or send to our team.',
  features: [
    {
      id: 'route-order',
      icon: 'route',
      title: 'Logical route sequencing',
      description: 'Groups nearby sights and transfers to reduce unnecessary backtracking.',
    },
    {
      id: 'pace-control',
      icon: 'sliders',
      title: 'Pace-aware daily blocks',
      description: 'Switch between relaxed mornings and fuller sightseeing schedules.',
    },
    {
      id: 'handoff',
      icon: 'clipboard',
      title: 'Ready to refine with our team',
      description: 'Use any draft route directly in your trip inquiry when you are ready.',
    },
  ],
  destinations: [
    {
      id: 'udaipur',
      label: 'Udaipur',
      searchLabel: 'Udaipur, Rajasthan',
    },
    {
      id: 'spiti',
      label: 'Spiti Valley',
      searchLabel: 'Spiti Valley, Himachal Pradesh',
    },
    {
      id: 'kerala',
      label: 'Munnar & Alleppey',
      searchLabel: 'Alleppey & Munnar, Kerala',
    },
  ],
  durations: ['3 Days', '5 Days'],
  paces: ['Relaxed', 'Balanced'],
  sampleItineraries: {
    udaipur: {
      '3 Days': {
        Relaxed: [
          { day: 'Day 1', plan: 'Arrive in Udaipur, check into a lakeside haveli, and evening walk by Pichola.' },
          { day: 'Day 2', plan: 'Morning visit to City Palace, quiet lunch, and sunset boat ride.' },
          { day: 'Day 3', plan: 'Saheliyon-ki-Bari gardens, local craft markets, and departure.' },
        ],
        Balanced: [
          { day: 'Day 1', plan: 'Arrive, explore Jagdish Temple & old city lanes, sunset from Ambrai Ghat.' },
          { day: 'Day 2', plan: 'City Palace complex, Crystal Gallery, and afternoon drive to Sajjangarh.' },
          { day: 'Day 3', plan: 'Bagore Ki Haveli, Fateh Sagar promenade, and onward departure.' },
        ],
      },
      '5 Days': {
        Relaxed: [
          { day: 'Days 1–2', plan: 'Settle into Udaipur, City Palace, and unhurried lakeside mornings.' },
          { day: 'Days 3–4', plan: 'Day excursion to Kumbhalgarh Fort and Ranakpur marble temples.' },
          { day: 'Day 5', plan: 'Local artisan studios and return transfer.' },
        ],
        Balanced: [
          { day: 'Days 1–2', plan: 'City Palace, Pichola boat ride, and Monsoon Palace hilltop views.' },
          { day: 'Days 3–4', plan: 'Overnight heritage stay near Kumbhalgarh and Ranakpur valley drive.' },
          { day: 'Day 5', plan: 'Morning market stroll in Hathipole and departure.' },
        ],
      },
    },
    spiti: {
      '3 Days': {
        Relaxed: [
          { day: 'Day 1', plan: 'Arrive in Kaza, rest for altitude acclimatization, and brief town walk.' },
          { day: 'Day 2', plan: 'Short scenic drive to Kee Monastery and Kibber village.' },
          { day: 'Day 3', plan: 'Morning views along the Spiti river valley and onward drive.' },
        ],
        Balanced: [
          { day: 'Day 1', plan: 'Reach Kaza, acclimatize, and visit the local monastery.' },
          { day: 'Day 2', plan: 'Kee Monastery, Chicham Bridge, and high-village circuit (Langza & Komic).' },
          { day: 'Day 3', plan: 'Tabo Monastery en route toward Kinnaur or Manali.' },
        ],
      },
      '5 Days': {
        Relaxed: [
          { day: 'Days 1–2', plan: 'Gradual ascent via Sangla or Tabo with rest for acclimatization.' },
          { day: 'Days 3–4', plan: 'Based in Kaza: Kee Monastery, Langza, and quiet mountain afternoons.' },
          { day: 'Day 5', plan: 'Begin return descent with scenic valley stops.' },
        ],
        Balanced: [
          { day: 'Days 1–2', plan: 'Tabo Monastery, Dhankar village viewpoint, and arrival in Kaza.' },
          { day: 'Days 3–4', plan: 'Pin Valley excursion, Kee Monastery, Chicham Bridge, and Hikkim.' },
          { day: 'Day 5', plan: 'Chandratal route or Kinnaur descent depending on road season.' },
        ],
      },
    },
    kerala: {
      '3 Days': {
        Relaxed: [
          { day: 'Day 1', plan: 'Kochi arrival and scenic drive up to a Munnar tea estate stay.' },
          { day: 'Day 2', plan: 'Slow morning tea-garden walk and misty Eravikulam viewpoints.' },
          { day: 'Day 3', plan: 'Afternoon descent back to Kochi for departure.' },
        ],
        Balanced: [
          { day: 'Day 1', plan: 'Kochi to Munnar via Cheeyappara waterfalls; evening tea museum visit.' },
          { day: 'Day 2', plan: 'Top Station drive, Mattupetty Lake, and plantation trail.' },
          { day: 'Day 3', plan: 'Morning spice garden stop en route to Kochi.' },
        ],
      },
      '5 Days': {
        Relaxed: [
          { day: 'Days 1–2', plan: 'Unwind in Munnar tea hills with gentle estate walks.' },
          { day: 'Days 3–4', plan: 'Drive down to Alleppey for a quiet overnight backwater stay.' },
          { day: 'Day 5', plan: 'Morning canal views and transfer to Kochi airport.' },
        ],
        Balanced: [
          { day: 'Days 1–2', plan: 'Munnar viewpoints, Eravikulam National Park, and tea estates.' },
          { day: 'Days 3–4', plan: 'Alleppey private houseboat cruise and village canoe ride.' },
          { day: 'Day 5', plan: 'Fort Kochi heritage walk before onward flight.' },
        ],
      },
    },
  },
};
