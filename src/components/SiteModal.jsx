import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SITE_CONTENT } from '../constants/index.js';
import { useStore } from '../context/StoreContext.jsx';
import { formatMoney } from '../utils/format.js';

export default function SiteModal() {
  const navigate = useNavigate();
  const {
    catalog,
    assets,
    activeModal,
    setActiveModal,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const filteredSearchPieces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [catalog, searchQuery]);

  if (!activeModal) return null;

  const openProductPage = (piece) => {
    setActiveModal(null);
    navigate(`/product/${piece.id}`);
  };

  return (
    <div
      className="bv-overlay-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setActiveModal(null);
      }}
    >
      <div className="bv-modal-card" role="dialog" aria-modal="true">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #DDD5C9',
            paddingBottom: '14px',
            marginBottom: '20px',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              color: '#746A5E',
              textTransform: 'uppercase',
            }}
          >
            {activeModal === 'search' && 'Search the Burkha Rail'}
            {activeModal === 'collection' && 'The Modest Couture Collection'}
            {activeModal === 'atelier' && 'Hijab Culture Ateliers'}
            {activeModal === 'care' && 'Silk & Crepe Garment Care'}
            {activeModal === 'journal' && 'Atelier Journal'}
            {activeModal === 'account' && 'Client Salon'}
            {activeModal === 'contact' && 'Private Appointments'}
          </span>
          <button
            type="button"
            onClick={() => setActiveModal(null)}
            style={{
              background: '#EFEAE2',
              border: 0,
              borderRadius: '999px',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
            aria-label="Close overlay"
          >
            ×
          </button>
        </div>

        {activeModal === 'search' && (
          <div>
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search silk, pleated crepe, oxblood, ivory..."
              style={{
                width: '100%',
                padding: '12px 14px',
                background: '#EDE8DF',
                border: '1px solid #DDD5C9',
                fontSize: '14px',
                color: '#1A1716',
                marginBottom: '18px',
              }}
            />
            <div style={{ display: 'grid', gap: '12px' }}>
              {filteredSearchPieces.map((piece) => (
                <button
                  key={piece.k}
                  type="button"
                  onClick={() => openProductPage(piece)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '56px 1fr auto',
                    gap: '14px',
                    alignItems: 'center',
                    textAlign: 'left',
                    background: '#FDFBF7',
                    border: '1px solid #ECE6DC',
                    padding: '10px 14px',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={assets ? assets[piece.k]?.frontUrl : piece.src}
                    alt={piece.name}
                    referrerPolicy="no-referrer"
                    style={{
                      width: '56px',
                      height: '72px',
                      objectFit: 'contain',
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '15px' }}>
                      {piece.name}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        color: '#746A5E',
                        marginTop: '3px',
                      }}
                    >
                      {piece.fabric}
                    </div>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>
                    {formatMoney(piece.price)}
                  </div>
                </button>
              ))}
              {filteredSearchPieces.length === 0 && (
                <p style={{ color: '#746A5E', fontSize: '14px', margin: 0 }}>
                  No burkhas match &quot;{searchQuery}&quot;.
                </p>
              )}
            </div>
          </div>
        )}

        {activeModal === 'collection' && (
          <div style={{ display: 'grid', gap: '14px' }}>
            {catalog.map((piece) => (
              <div
                key={piece.k}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '68px 1fr auto',
                  gap: '16px',
                  alignItems: 'center',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #ECE6DC',
                }}
              >
                <img
                  src={assets ? assets[piece.k]?.frontUrl : piece.src}
                  alt={piece.name}
                  referrerPolicy="no-referrer"
                  style={{
                    width: '68px',
                    height: '88px',
                    objectFit: 'contain',
                    background: '#F4EFE6',
                  }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px' }}>
                    {piece.name}
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: '#746A5E',
                      marginTop: '3px',
                    }}
                  >
                    {piece.fabric}
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: '#5A5148',
                      marginTop: '6px',
                      lineHeight: 1.5,
                    }}
                  >
                    {piece.description}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600, marginBottom: '8px' }}>
                    {formatMoney(piece.price)}
                  </div>
                  <button
                    type="button"
                    onClick={() => openProductPage(piece)}
                    style={{
                      padding: '8px 14px',
                      background: '#0E0D0C',
                      color: '#FFFFFF',
                      border: 0,
                      borderRadius: '999px',
                      fontSize: '12.5px',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    View Piece
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeModal === 'atelier' && (
          <div style={{ fontSize: '14px', lineHeight: 1.7, color: '#3B3631' }}>
            <p style={{ marginTop: 0 }}>
              Every Hijab Culture burkha is draped and hand-finished in small
              numbered editions with attention to modest coverage and graceful
              movement.
            </p>
            <p style={{ marginBottom: 0 }}>
              Using heavyweight Korean Nida, matte satin-crepe, and breathable
              Medina silk, our patternmakers balance effortless coverage with
              weightless drape.
            </p>
          </div>
        )}

        {activeModal === 'care' && (
          <div style={{ fontSize: '14px', lineHeight: 1.7, color: '#3B3631' }}>
            <p style={{ marginTop: 0 }}>
              <strong>Medina Silk &amp; Bias Georgette:</strong> Steam gently on
              low heat from the reverse side. Dry clean or hand-soak cold with
              neutral silk detergent.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Knife-Pleated French Crepe:</strong> Hang on
              wide-shouldered walnut hangers to preserve vertical pleat memory;
              never wring or press flat.
            </p>
          </div>
        )}

        {activeModal === 'journal' && (
          <div style={{ fontSize: '14px', lineHeight: 1.7, color: '#3B3631' }}>
            <p style={{ marginTop: 0 }}>
              <strong>Issue 04 — The Geometry of Drape:</strong> Why bias-cut
              outer layers and concealed plackets elevate everyday modest
              outerwear into timeless architectural silhouettes.
            </p>
            <p style={{ marginBottom: 0 }}>
              Explore how our Autumn/Winter palette pairs warm ivory and
              champagne tones against deep oxblood and obsidian.
            </p>
          </div>
        )}

        {(activeModal === 'account' || activeModal === 'contact') && (
          <div style={{ fontSize: '14px', lineHeight: 1.7, color: '#3B3631' }}>
            <p style={{ marginTop: 0 }}>
              {activeModal === 'account'
                ? 'Private Salon members receive complimentary hem length tailoring and priority access to seasonal burkha capsules.'
                : 'Visit our flagship boutique or arrange a bespoke length fitting with our couture team.'}
            </p>
            <p style={{ margin: '0 0 8px 0', fontWeight: 500 }}>
              {SITE_CONTENT.boutiqueAddress.title}
              <br />
              <span style={{ fontWeight: 400, color: '#5A5148' }}>
                {SITE_CONTENT.boutiqueAddress.line1},{' '}
                {SITE_CONTENT.boutiqueAddress.line2}
              </span>
            </p>
            <p style={{ color: '#746A5E', marginBottom: 0 }}>
              {SITE_CONTENT.salonEmail} · {SITE_CONTENT.salonHours}
              <br />
              Instagram:{' '}
              <a
                href={SITE_CONTENT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1A1716', textDecoration: 'underline' }}
              >
                {SITE_CONTENT.instagramHandle}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
