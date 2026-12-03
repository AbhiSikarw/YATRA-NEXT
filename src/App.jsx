import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TripPlanProvider } from './context/TripPlanContext';
import Navbar from './components/Navbar/Navbar';
import TripPlanDrawer from './components/TripPlanDrawer/TripPlanDrawer';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import TravelPage from './pages/TravelPage';
import { BRAND_INFO, NAV_LINKS } from './data/navigation';
import { FOOTER_CONTENT } from './data/footerData';

const SECTION_ROUTES = [
  { path: '/search', sectionId: 'search' },
  { path: '/destinations', sectionId: 'destinations' },
  { path: '/packages', sectionId: 'packages' },
  { path: '/why-yatranext', sectionId: 'why-yatranext' },
  { path: '/hotels', sectionId: 'hotels' },
  { path: '/trip-planner', sectionId: 'trip-planner' },
  { path: '/reviews', sectionId: 'testimonials' },
];

function App() {
  return (
    <TripPlanProvider>
      <BrowserRouter>
        <Navbar brand={BRAND_INFO} links={NAV_LINKS} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/travel" element={<TravelPage />} />
          <Route path="/travel/:routeId" element={<TravelPage />} />
          {SECTION_ROUTES.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<HomePage activeSection={route.sectionId} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <TripPlanDrawer />
        <Footer {...FOOTER_CONTENT} />
      </BrowserRouter>
    </TripPlanProvider>
  );
}

export default App;
