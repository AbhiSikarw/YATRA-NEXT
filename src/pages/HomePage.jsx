import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTripPlan } from '../context/TripPlanContext';
import Hero from '../components/Hero/Hero';
import TravelSearch from '../components/TravelSearch/TravelSearch';
import PopularDestinations from '../components/PopularDestinations/PopularDestinations';
import DestinationModal from '../components/PopularDestinations/DestinationModal';
import FeaturedPackages from '../components/FeaturedPackages/FeaturedPackages';
import WhyYatraNext from '../components/WhyYatraNext/WhyYatraNext';
import HotelPromo from '../components/HotelPromo/HotelPromo';
import TripPlannerPromo from '../components/TripPlannerPromo/TripPlannerPromo';
import Testimonials from '../components/Testimonials/Testimonials';
import { HERO_CONTENT } from '../data/heroData';
import { SEARCH_SECTION_CONTENT } from '../data/searchData';
import { DESTINATIONS_SECTION_CONTENT } from '../data/destinationsData';
import { PACKAGES_SECTION_CONTENT } from '../data/packagesData';
import { WHY_YATRANEXT_CONTENT } from '../data/whyYatraNextData';
import { HOTEL_PROMO_CONTENT } from '../data/hotelPromoData';
import { TRIP_PLANNER_CONTENT } from '../data/tripPlannerData';
import { TESTIMONIALS_CONTENT } from '../data/testimonialsData';
import { matchTravelCatalog } from '../utils/matchTravelCatalog';
import {
  STORAGE_KEYS,
  readStoredValue,
  writeStoredValue,
} from '../utils/storage';

const STAY_CATEGORY_TO_STYLE = {
  heritage: 'Boutique & Heritage Stays',
  retreats: 'Nature & Backwater Retreats',
  transit: 'City & Transit Hotels',
};

function HomePage({ activeSection }) {
  const [searchParams] = useSearchParams();
  const { openDrawer } = useTripPlan();

  const initialStoredSearch = readStoredValue(STORAGE_KEYS.LAST_SEARCH, null, (v) =>
    Boolean(v && typeof v === 'object' && v.destination)
  );

  const [destinationInput, setDestinationInput] = useState(
    () => initialStoredSearch?.destination || ''
  );
  const [searchQuery, setSearchQuery] = useState(() => initialStoredSearch);
  const [searchMatches, setSearchMatches] = useState(() =>
    initialStoredSearch
      ? matchTravelCatalog(
          initialStoredSearch,
          DESTINATIONS_SECTION_CONTENT.destinations,
          PACKAGES_SECTION_CONTENT.packages
        )
      : { matchedPackages: [], matchedDestinations: [] }
  );
  const [recentSearches, setRecentSearches] = useState(() =>
    readStoredValue(STORAGE_KEYS.RECENT_SEARCHES, [], Array.isArray)
  );
  const [selectedPlace, setSelectedPlace] = useState(null);

  useEffect(() => {
    const queryDest = searchParams.get('destination');
    if (queryDest) {
      const trimmed = queryDest.trim();
      if (trimmed) {
        const criteria = {
          destination: trimmed,
          tripType: 'All Experiences',
          departureDate: 'Flexible dates',
          travelers: '2 Travelers',
        };
        setDestinationInput(trimmed);
        setSearchQuery(criteria);
        setSearchMatches(
          matchTravelCatalog(
            criteria,
            DESTINATIONS_SECTION_CONTENT.destinations,
            PACKAGES_SECTION_CONTENT.packages
          )
        );
        writeStoredValue(STORAGE_KEYS.LAST_SEARCH, criteria);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (!activeSection) {
      return;
    }
    const targetElement = document.getElementById(activeSection);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeSection]);

  const handleSelectDestination = (place) => {
    setDestinationInput(place);
    const searchSection = document.getElementById('search');
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (criteria) => {
    const matches = matchTravelCatalog(
      criteria,
      DESTINATIONS_SECTION_CONTENT.destinations,
      PACKAGES_SECTION_CONTENT.packages
    );
    setSearchQuery(criteria);
    setSearchMatches(matches);
    writeStoredValue(STORAGE_KEYS.LAST_SEARCH, criteria);

    setRecentSearches((prev) => {
      const normalized = criteria.destination.trim();
      const next = [
        normalized,
        ...prev.filter((item) => item.toLowerCase() !== normalized.toLowerCase()),
      ].slice(0, 5);
      writeStoredValue(STORAGE_KEYS.RECENT_SEARCHES, next);
      return next;
    });
  };

  const handleResetSearch = () => {
    setSearchQuery(null);
    setSearchMatches({ matchedPackages: [], matchedDestinations: [] });
    writeStoredValue(STORAGE_KEYS.LAST_SEARCH, null);
  };

  const handleRequestStays = (stayCategory) => {
    openDrawer({
      stayStyle: STAY_CATEGORY_TO_STYLE[stayCategory?.id] || 'Boutique & Heritage Stays',
      notes: stayCategory
        ? `Interested in ${stayCategory.label}: ${stayCategory.title}`
        : '',
    });
  };

  return (
    <main>
      <Hero {...HERO_CONTENT} />
      <TravelSearch
        {...SEARCH_SECTION_CONTENT}
        destination={destinationInput}
        onDestinationChange={setDestinationInput}
        lastSearch={searchQuery}
        recentSearches={recentSearches}
        searchMatches={searchMatches}
        onSearch={handleSearchSubmit}
        onResetSearch={handleResetSearch}
        onInspectDestination={(place) => setSelectedPlace(place)}
      />
      <PopularDestinations
        {...DESTINATIONS_SECTION_CONTENT}
        onSelectDestination={handleSelectDestination}
        onOpenDetails={(place) => setSelectedPlace(place)}
      />
      <FeaturedPackages
        {...PACKAGES_SECTION_CONTENT}
        onRequestPackage={handleSelectDestination}
      />
      <WhyYatraNext {...WHY_YATRANEXT_CONTENT} />
      <HotelPromo
        {...HOTEL_PROMO_CONTENT}
        onRequestStays={handleRequestStays}
      />
      <TripPlannerPromo
        {...TRIP_PLANNER_CONTENT}
        onApplyDestination={handleSelectDestination}
      />
      <Testimonials {...TESTIMONIALS_CONTENT} />
      <DestinationModal
        destination={selectedPlace}
        onClose={() => setSelectedPlace(null)}
        onSelectDestination={handleSelectDestination}
      />
    </main>
  );
}

export default HomePage;
