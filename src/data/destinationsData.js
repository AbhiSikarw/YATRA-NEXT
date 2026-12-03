import udaipurImg from '../assets/destinations/udaipur.jpg';
import alleppeyImg from '../assets/destinations/alleppey.jpg';
import ladakhImg from '../assets/destinations/ladakh.jpg';
import rishikeshImg from '../assets/destinations/rishikesh.jpg';
import hampiImg from '../assets/destinations/hampi.jpg';
import darjeelingImg from '../assets/destinations/darjeeling.jpg';
import varanasiImg from '../assets/destinations/varanasi.jpg';
import jaisalmerImg from '../assets/destinations/jaisalmer.jpg';
import meghalayaImg from '../assets/destinations/meghalaya.jpg';
import kutchImg from '../assets/destinations/rann-of-kutch.jpg';
import mahabalipuramImg from '../assets/destinations/mahabalipuram.jpg';
import sikkimImg from '../assets/destinations/sikkim.jpg';

export const DESTINATIONS_SECTION_CONTENT = {
  eyebrow: 'Discover India',
  heading: 'Popular Indian',
  headingAccent: 'Destinations',
  subheading:
    'Click any place photograph or select Details to read route highlights, suggested stay length, and nearest arrival hubs.',
  regions: ['All Regions', 'North', 'West', 'South', 'East'],
  destinations: [
    {
      id: 'udaipur',
      name: 'Udaipur',
      state: 'Rajasthan',
      region: 'West',
      searchLabel: 'Udaipur, Rajasthan',
      bestSeason: 'Oct – Mar',
      description:
        'Lakeside palaces, quiet sandstone courtyards, and views of the Aravalli hills.',
      image: udaipurImg,
      imageAlt: 'Historic sandstone facade of the City Palace in Udaipur, Rajasthan',
      details: {
        overview:
          'Built around interconnected lakes and backed by the Aravalli hills, Udaipur pairs Mewar palace architecture with walkable old-city lanes, lakeside ghats, and calm courtyard havelis.',
        recommendedDuration: '3–4 Nights',
        nearestHub: 'Maharana Pratap Airport, Udaipur (UDR)',
        highlights: [
          'City Palace complex and royal courtyard museums',
          'Late-afternoon boat ride across Lake Pichola',
          'Evening strolls along Ambrai Ghat and Bagore Ki Haveli',
          'Day excursion to Kumbhalgarh Fort or Ranakpur',
        ],
      },
    },
    {
      id: 'alleppey',
      name: 'Alleppey Backwaters',
      state: 'Kerala',
      region: 'South',
      searchLabel: 'Alleppey & Munnar, Kerala',
      bestSeason: 'Nov – Feb',
      description:
        'Palm-lined canals, traditional wooden houseboats, and calm village waterways.',
      image: alleppeyImg,
      imageAlt: 'Traditional wooden houseboats gliding along the Alleppey backwaters in Kerala',
      details: {
        overview:
          'Alappuzha sits at the heart of Kerala’s backwater network—a quiet expanse of lagoons, shaded canals, and below-sea-level paddy fields best experienced at an unhurried pace.',
        recommendedDuration: '2–3 Nights',
        nearestHub: 'Cochin International Airport (COK) / Alappuzha Rail',
        highlights: [
          'Overnight cruise on a traditional wooden kettuvallam houseboat',
          'Early-morning shikara or canoe ride into narrow village canals',
          'Views of Kuttanad paddy fields and coconut-fringed banks',
          'Quiet coastal sunset near Mararikulam Beach',
        ],
      },
    },
    {
      id: 'ladakh',
      name: 'Leh & Pangong',
      state: 'Ladakh',
      region: 'North',
      searchLabel: 'Leh & Ladakh',
      bestSeason: 'May – Sep',
      description:
        'High-altitude mountain passes, monastic valleys, and clear turquoise lakes.',
      image: ladakhImg,
      imageAlt: 'Pangong Tso lake framed by rugged desert mountains in Ladakh',
      details: {
        overview:
          'Set across the trans-Himalayan plateau, Ladakh rewards careful acclimatization with dramatic high-altitude passes, century-old hillside monasteries, and shifting desert-lake colors.',
        recommendedDuration: '6–7 Nights',
        nearestHub: 'Kushok Bakula Rimpochee Airport, Leh (IXL)',
        highlights: [
          'Gentle acclimatization walks through Leh Old Town and Shanti Stupa',
          'Morning visits to Thiksey and Hemis monasteries',
          'High-pass drive over Khardung La into Nubra Valley',
          'Clear alpine mornings beside Pangong Tso',
        ],
      },
    },
    {
      id: 'rishikesh',
      name: 'Rishikesh',
      state: 'Uttarakhand',
      region: 'North',
      searchLabel: 'Rishikesh, Uttarakhand',
      bestSeason: 'Sep – Apr',
      description:
        'Forested Himalayan foothills where the Ganga meets quiet riverside retreats.',
      image: rishikeshImg,
      imageAlt: 'Suspension bridge crossing the Ganga river in Rishikesh with Himalayan foothills behind',
      details: {
        overview:
          'Where the Ganga emerges from the Shivalik foothills, Rishikesh blends riverside ghats, suspension bridges, and forested retreats ideal for slow mornings and nature walks.',
        recommendedDuration: '2–3 Nights',
        nearestHub: 'Dehradun Airport (DED) / Haridwar Junction',
        highlights: [
          'Evening Ganga Aarti along Triveni Ghat',
          'Scenic footbridge walks and riverside cafés in Tapovan',
          'Short forest trails toward Neer Garh waterfalls',
          'Early-morning yoga, meditation, or riverside quiet time',
        ],
      },
    },
    {
      id: 'hampi',
      name: 'Hampi',
      state: 'Karnataka',
      region: 'South',
      searchLabel: 'Hampi, Karnataka',
      bestSeason: 'Oct – Feb',
      description:
        'Granite boulder landscapes surrounding centuries-old Vijayanagara stone temples.',
      image: hampiImg,
      imageAlt: 'Carved Stone Chariot monument at Vittala Temple complex in Hampi, Karnataka',
      details: {
        overview:
          'Spread across a surreal valley of weathered granite boulders and banana groves, Hampi preserves the grand stone pavilions, aqueducts, and temple bazaars of the Vijayanagara Empire.',
        recommendedDuration: '2–3 Nights',
        nearestHub: 'Hosapete Junction (HPT) / Hubballi Airport (HBX)',
        highlights: [
          'Vittala Temple courtyard and carved Stone Chariot',
          'Virupaksha Temple and historic Hampi Bazaar colonnades',
          'Sunrise or sunset climb up Hemakuta and Matanga hills',
          'Traditional coracle ride across the Tungabhadra river',
        ],
      },
    },
    {
      id: 'darjeeling',
      name: 'Darjeeling',
      state: 'West Bengal',
      region: 'East',
      searchLabel: 'Darjeeling, West Bengal',
      bestSeason: 'Mar – May, Oct – Nov',
      description:
        'Misty hillside tea estates, heritage hill railways, and Eastern Himalayan ridges.',
      image: darjeelingImg,
      imageAlt: 'Terraced green tea gardens on misty hillsides in Darjeeling, West Bengal',
      details: {
        overview:
          'Perched along steep Himalayan ridges, Darjeeling offers crisp mountain air, working heritage tea gardens, colonial-era bakeries, and sweeping vistas toward Kangchenjunga on clear mornings.',
        recommendedDuration: '3–4 Nights',
        nearestHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
        highlights: [
          'Early-morning mountain views from Tiger Hill and Observatory Hill',
          'Guided tea-estate walks and first-flush tastings',
          'Heritage narrow-gauge Darjeeling Himalayan Railway ride',
          'Quiet afternoon strolls around Chowrasta Mall Road',
        ],
      },
    },
    {
      id: 'varanasi',
      name: 'Varanasi',
      state: 'Uttar Pradesh',
      region: 'North',
      searchLabel: 'Varanasi, Uttar Pradesh',
      bestSeason: 'Oct – Mar',
      description:
        'Ancient stone riverfront ghats, dawn boat rides along the Ganga, and historic alleys.',
      image: varanasiImg,
      imageAlt: 'Wooden boats moored along the stone ghats of the Ganga river in Varanasi',
      details: {
        overview:
          'One of India’s oldest living riverfront cities, Varanasi unfolds best at daybreak along its stepped stone ghats, weaving together music traditions, silk craftsmanship, and neighboring Sarnath.',
        recommendedDuration: '2–3 Nights',
        nearestHub: 'Lal Bahadur Shastri Airport (VNS) / Varanasi Jn',
        highlights: [
          'Dawn wooden boat ride from Assi Ghat to Manikarnika',
          'Evening Ganga Aarti ceremony at Dashashwamedh Ghat',
          'Guided morning heritage walk through old city lanes',
          'Quiet afternoon visit to the Buddhist stupas at Sarnath',
        ],
      },
    },
    {
      id: 'jaisalmer',
      name: 'Jaisalmer',
      state: 'Rajasthan',
      region: 'West',
      searchLabel: 'Jaisalmer, Rajasthan',
      bestSeason: 'Nov – Feb',
      description:
        'Golden sandstone ramparts of the living desert fort and quiet Thar dunes beyond.',
      image: jaisalmerImg,
      imageAlt: 'Panoramic view of Jaisalmer Fort rising above golden sandstone homes in Rajasthan',
      details: {
        overview:
          'Rising from the edge of the Thar Desert in warm honey-colored sandstone, Jaisalmer centers on its inhabited 12th-century hilltop fort, intricately carved merchant havelis, and open desert skies.',
        recommendedDuration: '2–3 Nights',
        nearestHub: 'Jaisalmer Airport (JSA) / Jaisalmer Rail',
        highlights: [
          'Walking the narrow alleys inside Sonar Quila (Jaisalmer Fort)',
          'Intricate latticework at Patwon Ki Haveli and Salim Singh Ki Haveli',
          'Calm sunset hours at less crowded dunes around Khuri',
          'Early-morning reflections by Gadisar Lake',
        ],
      },
    },
    {
      id: 'meghalaya',
      name: 'Sohra & Khasi Hills',
      state: 'Meghalaya',
      region: 'East',
      searchLabel: 'Sohra & Shillong, Meghalaya',
      bestSeason: 'Oct – Apr',
      description:
        'Cloud-draped plateau cliffs, plunging canyon waterfalls, and clear forest rivers.',
      image: meghalayaImg,
      imageAlt: 'Nohkalikai Falls plunging down misty green cliffs near Sohra, Meghalaya',
      details: {
        overview:
          'Across the rolling East Khasi plateau, Sohra (Cherrapunji) and nearby valleys reveal dramatic canyon drops, living bio-engineered root bridges, and remarkably clear emerald rivers.',
        recommendedDuration: '3–4 Nights',
        nearestHub: 'Guwahati Airport (GAU) / Shillong Airport (SHL)',
        highlights: [
          'Cliffside overlooks at Nohkalikai and Seven Sisters waterfalls',
          'Forest hike to the Double-Decker Living Root Bridge in Nongriat',
          'Crystal-clear boat ride on the Umngot River at Dawki',
          'Scenic plateau drives via Laitlum Canyon and Shillong',
        ],
      },
    },
    {
      id: 'kutch',
      name: 'Rann of Kutch',
      state: 'Gujarat',
      region: 'West',
      searchLabel: 'Rann of Kutch, Gujarat',
      bestSeason: 'Nov – Feb',
      description:
        'Vast white salt desert horizons, warm sunset skies, and Kutchi craft villages.',
      image: kutchImg,
      imageAlt: 'Sunset across the white salt flats of the Great Rann of Kutch in Gujarat',
      details: {
        overview:
          'Each winter, the seasonal salt flats of the Great Rann of Kutch dry into a gleaming white expanse bordered by traditional mud-bhunga hamlets and renowned textile and Rogan-art villages.',
        recommendedDuration: '2–3 Nights',
        nearestHub: 'Bhuj Airport (BHJ) / Bhuj Rail',
        highlights: [
          'Sunset and moonlit walks across the White Rann near Dhordo',
          'Meeting weaving and block-print artisans in Bhujodi and Ajrakhpur',
          'Panoramic salt-desert views from Kalo Dungar (Black Hill)',
          'Historic Aina Mahal and Prag Mahal palaces in Bhuj',
        ],
      },
    },
    {
      id: 'mahabalipuram',
      name: 'Mahabalipuram',
      state: 'Tamil Nadu',
      region: 'South',
      searchLabel: 'Mahabalipuram, Tamil Nadu',
      bestSeason: 'Nov – Feb',
      description:
        'Seventh-century coastal granite shrines and carved rock reliefs along the Bay of Bengal.',
      image: mahabalipuramImg,
      imageAlt: 'Ancient stone lion carving and temple stonework at Mahabalipuram, Tamil Nadu',
      details: {
        overview:
          'Along the Coromandel Coast south of Chennai, Mamallapuram showcases early Pallava stone artistry—from wave-washed Shore Temple shrines to monolithic rock-cut rathas and open-air carvings.',
        recommendedDuration: '1–2 Nights',
        nearestHub: 'Chennai International Airport (MAA)',
        highlights: [
          'Early-morning visit to the coastal Shore Temple',
          'Pancha Rathas monolithic rock-cut temple complex',
          'Descent of the Ganges (Arjuna’s Penance) open-air bas-relief',
          'Walks past local stone-carving workshops and coastal cafés',
        ],
      },
    },
    {
      id: 'sikkim',
      name: 'Tsomgo & Gangtok',
      state: 'Sikkim',
      region: 'East',
      searchLabel: 'Gangtok & Tsomgo, Sikkim',
      bestSeason: 'Mar – May, Oct – Dec',
      description:
        'High-altitude glacial lakes, prayer-flag ridges, and serene Eastern Himalayan passes.',
      image: sikkimImg,
      imageAlt: 'Snow-lined cliffs reflecting in Tsomgo Lake in East Sikkim',
      details: {
        overview:
          'Sikkim blends clean hillside towns, quiet Buddhist monasteries, and crisp alpine passes. Base yourself in Gangtok for slow ridge walks and day drives up to snow-rimmed Tsomgo Lake.',
        recommendedDuration: '4–5 Nights',
        nearestHub: 'Bagdogra Airport (IXB) / New Jalpaiguri (NJP)',
        highlights: [
          'High-altitude excursion to glacial Tsomgo (Changu) Lake',
          'Calm morning visits to Rumtek and Enchey monasteries',
          'Traffic-free evening strolls along MG Marg in Gangtok',
          'Clear mountain sunrises from Tashi Viewpoint',
        ],
      },
    },
  ],
};
