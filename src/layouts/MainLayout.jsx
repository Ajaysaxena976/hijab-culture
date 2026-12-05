import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import CartDrawer from '../components/CartDrawer.jsx';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';
import SiteModal from '../components/SiteModal.jsx';

export default function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Keep global --u design scale updated across all routes
  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (!vw || !vh) return;
      const isMobile = vw <= 820;
      const u = isMobile
        ? Math.min(vw / 390, vh / 780)
        : Math.min(vw / 1440, vh / 900);
      document.documentElement.style.setProperty('--u', `${u}px`);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <>
      <div className={`page ${isHome ? 'is-rail-page' : 'is-detail-page'}`}>
        <Navbar />
        <main className="page-main">
          <Outlet />
        </main>
        <Footer />
      </div>
      <CartDrawer />
      <SiteModal />
    </>
  );
}
