import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Building2, Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '../BrandLogo/BrandLogo';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';
import './Footer.css';

function Footer({ brand, company, quickLinks, copyrightYear }) {
  const location = useLocation();

  const handleLinkClick = (event, href, sectionId) => {
    if (location.pathname === href && sectionId) {
      event.preventDefault();
      const targetElement = document.getElementById(sectionId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <div className="footer__brand">
              <BrandLogo name={brand.name} tagline={brand.tagline} variant="dark-bg" />
            </div>

            <p className="footer__description">{brand.description}</p>

            <div className="footer__corporate">
              <p className="footer__legal-name">{company.legalName}</p>
              <p className="footer__cin">
                <Building2 size={14} className="footer__icon" aria-hidden="true" />
                <span>CIN: {company.cin}</span>
              </p>
            </div>
          </div>

          <div className="footer__links-col">
            <h2 className="footer__col-heading">Explore</h2>
            <nav aria-label="Footer navigation">
              <ul className="footer__link-list">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="footer__link"
                      onClick={(event) => handleLinkClick(event, link.href, link.sectionId)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer__contact-col">
            <h2 className="footer__col-heading">Registered Office</h2>
            <address className="footer__address">
              <div className="footer__contact-row">
                <MapPin size={16} className="footer__icon footer__icon--top" aria-hidden="true" />
                <div>
                  {company.addressLines.map((line) => (
                    <span key={line} className="footer__address-line">
                      {line}
                    </span>
                  ))}
                </div>
              </div>

              {company.phone && (
                <div className="footer__contact-row">
                  <Phone size={16} className="footer__icon" aria-hidden="true" />
                  <a
                    href={company.phoneHref || `tel:${company.phone.replace(/[^\d+]/g, '')}`}
                    className="footer__email-link"
                  >
                    {company.phone}
                  </a>
                </div>
              )}

              <div className="footer__contact-row">
                <Mail size={16} className="footer__icon" aria-hidden="true" />
                <a
                  href={`mailto:${company.email}`}
                  className="footer__email-link"
                >
                  {company.email}
                </a>
              </div>

              <div className="footer__contact-actions">
                <a
                  href={buildWhatsAppInquiryUrl(
                    'Hello YatraNext Private Limited, I would like to inquire about planning a trip.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__icon-btn"
                  aria-label="Inquire on WhatsApp"
                  title="Inquire on WhatsApp"
                >
                  <WhatsAppIcon size={21} />
                </a>

                <a
                  href={buildMailtoInquiryUrl(
                    'Travel Inquiry — YatraNext',
                    'Hello YatraNext Private Limited, I would like to inquire about planning a trip.'
                  )}
                  className="footer__icon-btn"
                  aria-label="Inquire via Email"
                  title="Inquire via Email"
                >
                  <MailIcon size={21} />
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {copyrightYear} {company.legalName}. All rights reserved.
          </p>

          <button
            type="button"
            className="footer__top-btn"
            onClick={handleScrollToTop}
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
