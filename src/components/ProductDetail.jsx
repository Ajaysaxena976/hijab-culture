import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LENGTHS, SIZES, getProductById } from '../constants/index.js';
import { useStore } from '../context/StoreContext.jsx';
import { formatMoney } from '../utils/format.js';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { catalog, assets, addToCart, setDrawerOpen, setActiveModal } =
    useStore();

  const product = useMemo(() => getProductById(id, catalog), [id, catalog]);

  const [viewMode, setViewMode] = useState('front');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedLength, setSelectedLength] = useState('56"');
  const [adding, setAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Reset selections & scroll top when navigating between products
  useEffect(() => {
    setViewMode('front');
    setSelectedSize('M');
    setSelectedLength('56"');
    setAdding(false);
    setJustAdded(false);
    const pageEl = document.querySelector('.page.is-detail-page');
    if (pageEl) {
      pageEl.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  // Ensure html.is-loading is cleared if user lands directly on /product/:id
  useEffect(() => {
    document.documentElement.classList.remove('is-loading');
  }, []);

  if (!product) {
    return (
      <section className="pd-wrap">
        <div className="pd-not-found">
          <p className="pd-eyebrow">ARCHIVE PIECE NOT FOUND</p>
          <h1 className="pd-title">This silhouette is no longer on the rail.</h1>
          <p className="pd-desc">
            Return to the curved rail to explore our current Medina silk and
            French crepe burkha collection.
          </p>
          <button
            type="button"
            className="pd-add-btn"
            style={{ maxWidth: '260px', marginTop: '24px' }}
            onClick={() => navigate('/')}
          >
            Return to The Rail
          </button>
        </div>
      </section>
    );
  }

  const asset = assets ? assets[product.k] : null;
  const frontImg = asset ? asset.frontUrl : product.src;
  const backImg = asset ? asset.backUrl : product.src;
  const studioImg = product.src;

  const activeImage =
    viewMode === 'back'
      ? backImg
      : viewMode === 'editorial'
      ? studioImg
      : frontImg;

  const relatedProducts = catalog.filter((item) => item.k !== product.k);

  const handleAdd = () => {
    if (adding) return;
    setAdding(true);
    setTimeout(() => {
      addToCart(product, selectedSize, selectedLength);
      setAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2600);
    }, 450);
  };

  return (
    <section className="pd-wrap" aria-label={product.name}>
      {/* Top Breadcrumb & Back Bar */}
      <div className="pd-topbar">
        <button
          type="button"
          className="pd-back-btn"
          onClick={() => navigate('/')}
        >
          <svg viewBox="0 0 16 10" fill="none" aria-hidden="true">
            <line
              x1="15"
              y1="5"
              x2="1.5"
              y2="5"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M5.5 1.2L1.2 5L5.5 8.8"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back to The Rail</span>
        </button>

        <div className="pd-breadcrumb">
          <span>{product.category}</span>
          <span aria-hidden="true">/</span>
          <span>{product.sku}</span>
        </div>
      </div>

      {/* Main Two-Column Product Showcase */}
      <div className="pd-grid">
        {/* Left: Visual Stage */}
        <div className="pd-gallery">
          <div className="pd-stage">
            {viewMode !== 'editorial' && (
              <div className="pd-stage-rod" aria-hidden="true" />
            )}
            <img
              src={activeImage}
              alt={`${product.name} — ${viewMode} view`}
              className={
                viewMode === 'editorial'
                  ? 'pd-stage-img is-editorial'
                  : 'pd-stage-img'
              }
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="pd-thumbs" role="tablist" aria-label="Garment views">
            {[
              { key: 'front', label: 'Front Drape', img: frontImg },
              { key: 'back', label: 'Rear Seam', img: backImg },
              { key: 'editorial', label: 'Atelier Study', img: studioImg },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.key}
                className={`pd-thumb-btn${
                  viewMode === tab.key ? ' is-active' : ''
                }`}
                onClick={() => setViewMode(tab.key)}
              >
                <div className="pd-thumb-box">
                  <img
                    src={tab.img}
                    alt={tab.label}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Garment Dossier & Purchase Controls */}
        <div className="pd-info">
          <div className="pd-eyebrow">
            HIJAB CULTURE · {product.category.toUpperCase()}
          </div>

          <h1 className="pd-title">{product.name}</h1>

          <div className="pd-price-row">
            <span className="pd-price">{formatMoney(product.price)}</span>
            <span className="pd-fabric-pill">{product.fabric}</span>
          </div>

          <p className="pd-desc">{product.description}</p>

          {/* Size Selector */}
          <div className="pd-option-block">
            <div className="pd-option-head">
              <span className="pd-option-label">SIZE</span>
              <span className="pd-option-value">{selectedSize}</span>
            </div>
            <div className="pd-pills">
              {(product.sizes || SIZES).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className="pd-pill"
                  data-selected={selectedSize === sz}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Tailored Length Selector */}
          <div className="pd-option-block">
            <div className="pd-option-head">
              <span className="pd-option-label">CUSTOM HEM LENGTH</span>
              <span className="pd-option-value">{selectedLength}</span>
            </div>
            <div className="pd-pills">
              {(product.lengths || LENGTHS).map((len) => (
                <button
                  key={len}
                  type="button"
                  className="pd-pill is-wide"
                  data-selected={selectedLength === len}
                  onClick={() => setSelectedLength(len)}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Actions */}
          <div className="pd-actions">
            <button
              type="button"
              className={`pd-add-btn${adding ? ' is-adding' : ''}`}
              disabled={adding}
              onClick={handleAdd}
            >
              {adding ? (
                <>
                  <span className="qv-spinner" aria-hidden="true" />
                  <span>Adding to Bag…</span>
                </>
              ) : justAdded ? (
                <span>Added to Bag ✓</span>
              ) : (
                <span>Add to Bag — {formatMoney(product.price)}</span>
              )}
            </button>

            {justAdded && (
              <button
                type="button"
                className="pd-secondary-btn"
                onClick={() => setDrawerOpen(true)}
              >
                Open Cart Drawer
              </button>
            )}
          </div>

          {/* Craftsmanship & Care Details */}
          <div className="pd-details-box">
            <div className="pd-details-heading">CRAFTSMANSHIP &amp; FIT</div>
            <ul className="pd-details-list">
              {product.details?.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>

            <div className="pd-care-row">
              <div>
                <div className="pd-details-heading">FABRIC CARE</div>
                <p className="pd-care-text">{product.care}</p>
              </div>
              <div className="pd-care-links">
                <button
                  type="button"
                  onClick={() => setActiveModal('care')}
                >
                  Care Guide
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('contact')}
                >
                  Book Fitting
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces from the Rail */}
      <div className="pd-related">
        <div className="pd-related-head">
          <div>
            <div className="pd-eyebrow">CURATED PAIRINGS</div>
            <h2 className="pd-related-title">More Silhouettes from The Rail</h2>
          </div>
          <button
            type="button"
            className="shop-link"
            style={{ marginTop: 0 }}
            onClick={() => navigate('/')}
          >
            <span>Explore Full Rail</span>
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

        <div className="pd-related-grid">
          {relatedProducts.map((item) => {
            const relImg = assets ? assets[item.k]?.frontUrl : item.src;
            return (
              <button
                key={item.id}
                type="button"
                className="pd-related-card"
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <div className="pd-related-thumb">
                  <img
                    src={relImg}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pd-related-meta">
                  <div className="pd-related-name">{item.name}</div>
                  <div className="pd-related-fabric">{item.fabric}</div>
                  <div className="pd-related-price">
                    {formatMoney(item.price)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
