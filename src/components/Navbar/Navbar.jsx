import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bookmark, Menu, X } from 'lucide-react';
import BrandLogo from '../BrandLogo/BrandLogo';
import { useTripPlan } from '../../context/TripPlanContext';
import './Navbar.css';

function Navbar({ brand, links, ctaLabel = 'Plan a Trip', ctaHref = '/trip-planner' }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { savedItems, openDrawer } = useTripPlan();

  const handleRouteClick = (event, href, sectionId) => {
    setIsMobileMenuOpen(false);

    if (href === '/' && location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname === href && sectionId) {
      event.preventDefault();
      const targetElement = document.getElementById(sectionId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          onClick={(event) => handleRouteClick(event, '/', null)}
          aria-label={`${brand.name} — ${brand.tagline}`}
        >
          <BrandLogo name={brand.name} tagline={brand.tagline} variant="light-bg" />
        </Link>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {links.map((item) => (
              <li key={item.href} className="navbar__item">
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                  onClick={(event) =>
                    handleRouteClick(event, item.href, item.sectionId)
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__plan-btn"
            onClick={() => {
              setIsMobileMenuOpen(false);
              openDrawer();
            }}
            aria-label={`Open Trip Plan and Inquiry drawer (${savedItems.length} saved)`}
          >
            <Bookmark size={16} aria-hidden="true" />
            <span>Trip Plan</span>
            {savedItems.length > 0 && (
              <span className="navbar__plan-badge">{savedItems.length}</span>
            )}
          </button>

          <Link
            to={ctaHref}
            className="btn btn--primary navbar__cta"
            onClick={(event) => handleRouteClick(event, ctaHref, 'trip-planner')}
          >
            {ctaLabel}
          </Link>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="navbar__mobile-menu">
          <nav aria-label="Mobile navigation">
            <ul className="navbar__mobile-list">
              {links.map((item) => (
                <li key={item.href} className="navbar__mobile-item">
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                    }
                    onClick={(event) =>
                      handleRouteClick(event, item.href, item.sectionId)
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="navbar__mobile-actions">
            <button
              type="button"
              className="btn btn--outline navbar__mobile-cta"
              onClick={() => {
                setIsMobileMenuOpen(false);
                openDrawer();
              }}
            >
              <Bookmark size={16} aria-hidden="true" />
              <span>Trip Plan ({savedItems.length})</span>
            </button>
            <Link
              to={ctaHref}
              className="btn btn--primary navbar__mobile-cta"
              onClick={(event) => handleRouteClick(event, ctaHref, 'trip-planner')}
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
