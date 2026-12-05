import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext.jsx';
import { formatMoney } from '../../utils/format.js';

const FILTER_TABS = [
  'All',
  'Heritage Couture',
  'Evening Couture',
  'Signature Abaya',
  'Everyday',
];

export default function NewArrivals() {
  const navigate = useNavigate();
  const { catalog, assets, addToCart, setActiveModal } = useStore();
  const [selectedTab, setSelectedTab] = useState('All');

  const filteredProducts = useMemo(() => {
    if (selectedTab === 'All') return catalog;
    if (selectedTab === 'Everyday') {
      return catalog.filter(
        (item) =>
          item.category === 'Everyday Modest' ||
          item.category === 'Tailored Classic' ||
          item.category === 'Occasion Capsule'
      );
    }
    return catalog.filter((item) => item.category === selectedTab);
  }, [catalog, selectedTab]);

  return (
    <section
      id="new-arrivals"
      className="hc-section"
      aria-labelledby="new-arrivals-heading"
    >
      <div className="hc-container">
        <div className="hc-section-head">
          <div>
            <span className="hc-eyebrow">SEASONAL EDIT · NEW ARRIVALS</span>
            <h2 id="new-arrivals-heading" className="hc-heading">
              Latest Silhouettes on the Rail
            </h2>
          </div>

          <button
            type="button"
            className="shop-link"
            style={{ marginTop: 0 }}
            onClick={() => setActiveModal('collection')}
          >
            <span>Browse Full Index ({catalog.length})</span>
            <svg viewBox="0 0 15 10" fill="none" aria-hidden="true">
              <line
                x1="0"
                y1="5"
                x2="13.5"
                y2="5"
                stroke="#1A1716"
                strokeWidth="1.3"
              />
              <path
                d="M9.5 1.2L13.8 5L9.5 8.8"
                stroke="#1A1716"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="hc-filter-row" role="tablist" aria-label="Filter burkhas">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selectedTab === tab}
              className={`hc-filter-pill${selectedTab === tab ? ' is-active' : ''}`}
              onClick={() => setSelectedTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="hc-arrivals-grid">
          {filteredProducts.map((piece, idx) => {
            const imgSrc = assets ? assets[piece.k]?.frontUrl : piece.src;
            return (
              <article key={piece.id} className="hc-product-card">
                <button
                  type="button"
                  className="hc-product-media"
                  aria-label={`View ${piece.name}`}
                  onClick={() => navigate(`/product/${piece.id}`)}
                >
                  <span className="hc-product-badge">
                    {idx < 3 ? 'NEW' : piece.sku}
                  </span>
                  <img
                    src={imgSrc}
                    alt={piece.name}
                    referrerPolicy="no-referrer"
                  />
                </button>

                <div className="hc-product-body">
                  <div className="hc-product-cat">{piece.category}</div>
                  <button
                    type="button"
                    className="hc-product-name"
                    onClick={() => navigate(`/product/${piece.id}`)}
                  >
                    {piece.name}
                  </button>
                  <div className="hc-product-fabric">{piece.fabric}</div>

                  <div className="hc-product-foot">
                    <span className="hc-product-price">
                      {formatMoney(piece.price)}
                    </span>
                    <div className="hc-product-actions">
                      <button
                        type="button"
                        className="hc-quick-add"
                        onClick={() => addToCart(piece, 'M', '56"')}
                      >
                        + Bag
                      </button>
                      <button
                        type="button"
                        className="hc-view-btn"
                        onClick={() => navigate(`/product/${piece.id}`)}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
