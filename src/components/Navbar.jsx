import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import logoImg from '../assets/images/logo.png';
import { SITE_CONTENT } from '../constants/index.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    totalCount,
    activeModal,
    setActiveModal,
    setDrawerOpen,
    setCheckoutDone,
    bagBtnRef,
    bagBadgeRef,
    triggerRailScroll,
  } = useStore();

  const isHome = location.pathname === '/';

  const handleGoHome = () => {
    setActiveModal(null);
    if (!isHome) {
      navigate('/');
    } else {
      const pageEl = document.querySelector('.page');
      pageEl?.scrollTo({ top: 0, behavior: 'smooth' });
    }
    triggerRailScroll('start');
  };

  const handleGoRail = () => {
    setActiveModal(null);
    if (!isHome) {
      navigate('/');
      setTimeout(() => triggerRailScroll('center'), 80);
    } else {
      triggerRailScroll('center');
    }
  };

  const handleGoNewArrivals = () => {
    setActiveModal(null);
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        document
          .getElementById('new-arrivals')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document
        .getElementById('new-arrivals')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="site-header">
      {/* Top Announcement & Boutique Utility Bar */}
      <div className="utility-bar">
        <div className="utility-left">
          <span>{SITE_CONTENT.announcementText}</span>
        </div>

        <div className="utility-right">
          <a
            href={SITE_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="utility-ig-link"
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
          <button
            type="button"
            className="utility-hide-mobile"
            onClick={() => setActiveModal('care')}
          >
            Care Guide
          </button>
          <button
            type="button"
            className="utility-hide-mobile"
            onClick={() => setActiveModal('contact')}
          >
            Boutique &amp; Fittings
          </button>
        </div>
      </div>

      {/* Primary Navigation Row */}
      <header className="nav-row">
        <button type="button" className="wordmark" onClick={handleGoHome}>
          <img
            src={logoImg}
            alt="Hijab Culture logo"
            className="wordmark-logo h-8 w-11 md:h-16 md:w-22"
          />
          <span>{SITE_CONTENT.brandName}</span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          <button
            type="button"
            data-active={isHome && !activeModal}
            onClick={handleGoHome}
          >
            Home
          </button>
          <button type="button" onClick={handleGoNewArrivals}>
            New Arrivals
          </button>
          <button type="button" onClick={handleGoRail}>
            The Rail
          </button>
          <button
            type="button"
            data-active={activeModal === 'atelier'}
            onClick={() => setActiveModal('atelier')}
          >
            Atelier
          </button>
          <button
            type="button"
            data-active={activeModal === 'contact'}
            onClick={() => setActiveModal('contact')}
          >
            Contact
          </button>
        </nav>

        <div className="nav-tools">
          <button
            type="button"
            className="search-pill"
            aria-label="Search burkha collection"
            onClick={() => setActiveModal('search')}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle
                cx="10.5"
                cy="10.5"
                r="7"
                stroke="#2A2420"
                strokeWidth="1.7"
              />
              <line
                x1="15.8"
                y1="15.8"
                x2="20.5"
                y2="20.5"
                stroke="#2A2420"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <span>Search</span>
          </button>

          <button
            type="button"
            className="account-btn"
            aria-label="Client account"
            onClick={() => setActiveModal('account')}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle
                cx="12"
                cy="8"
                r="4"
                stroke="#1A1716"
                strokeWidth="1.6"
              />
              <path
                d="M4.5 20.5c1.5-3.6 4.4-5.2 7.5-5.2s6 1.6 7.5 5.2"
                stroke="#1A1716"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            ref={bagBtnRef}
            className="bag-btn"
            aria-label={`Shopping bag with ${totalCount} items`}
            onClick={() => {
              setCheckoutDone(false);
              setDrawerOpen(true);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5.5 8.5h13l1.2 12H4.3l1.2-12z"
                stroke="#1A1716"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M9 8.5V6.8a3 3 0 0 1 6 0v1.7"
                stroke="#1A1716"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span ref={bagBadgeRef} className="bag-badge">
              {totalCount}
            </span>
          </button>
        </div>
      </header>
    </div>
  );
}
