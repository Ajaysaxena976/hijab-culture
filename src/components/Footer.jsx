import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';
import { SITE_CONTENT } from '../constants/index.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const { catalog, setActiveModal, triggerRailScroll } = useStore();

  const handleGoTop = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      document.querySelector('.page')?.scrollTo({ top: 0, behavior: 'smooth' });
    }
    triggerRailScroll('start');
  };

  return (
    <footer className="hc-footer" aria-label="Site footer">
      <div className="hc-container">
        <div className="hc-footer-grid">
          {/* Brand Column with logo.png */}
          <div className="hc-footer-brand">
            <button
              type="button"
              className="hc-footer-logo-btn"
              onClick={handleGoTop}
            >
              <img
                src={logoImg}
                alt="Hijab Culture"
                className="hc-footer-logo-img"
              />
              <div>
                <div className="hc-footer-wordmark">
                  {SITE_CONTENT.brandName}
                </div>
                <div className="hc-footer-tagline">{SITE_CONTENT.tagline}</div>
              </div>
            </button>

            <p className="hc-footer-desc">
              Handcrafted Medina silk, Korean Nida, and French crepe burkhas
              cut for effortless coverage and fluid everyday drape.
            </p>

            <a
              href={SITE_CONTENT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hc-footer-ig"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>{SITE_CONTENT.instagramHandle}</span>
            </a>
          </div>

          {/* Curated Pieces */}
          <div className="hc-footer-col">
            <h3 className="hc-footer-heading">SILHOUETTES</h3>
            <ul className="hc-footer-links">
              {catalog.slice(0, 5).map((piece) => (
                <li key={piece.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/product/${piece.id}`)}
                  >
                    {piece.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison & Client Care */}
          <div className="hc-footer-col">
            <h3 className="hc-footer-heading">MAISON &amp; CARE</h3>
            <ul className="hc-footer-links">
              <li>
                <button type="button" onClick={handleGoTop}>
                  The Curved Rail
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('collection')}
                >
                  Full Collection Index
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('atelier')}>
                  About Our Atelier
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('care')}>
                  Silk &amp; Crepe Care
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveModal('contact')}>
                  Private Fittings
                </button>
              </li>
            </ul>
          </div>

          {/* Boutique Address & Hours */}
          <div className="hc-footer-col">
            <h3 className="hc-footer-heading">BOUTIQUE &amp; SALON</h3>
            <address className="hc-footer-address">
              <strong>{SITE_CONTENT.boutiqueAddress.title}</strong>
              <span>{SITE_CONTENT.boutiqueAddress.line1}</span>
              <span>{SITE_CONTENT.boutiqueAddress.line2}</span>
            </address>
            <div className="hc-footer-contact-meta">
              <span>{SITE_CONTENT.salonHours}</span>
              <a href={`mailto:${SITE_CONTENT.salonEmail}`}>
                {SITE_CONTENT.salonEmail}
              </a>
              <span>{SITE_CONTENT.salonPhone}</span>
            </div>
          </div>
        </div>

        <div className="hc-footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} Hijab Culture. All rights
            reserved.
          </span>
          <span>
            Custom Hemming 52&quot;–60&quot; · Matching Shayla Included
          </span>
        </div>
      </div>
    </footer>
  );
}
