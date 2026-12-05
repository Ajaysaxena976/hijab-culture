import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CAPSULE_COLLECTIONS } from '../../constants/index.js';
import { useStore } from '../../context/StoreContext.jsx';

export default function CollectionShowcase() {
  const navigate = useNavigate();
  const { catalog, assets } = useStore();

  return (
    <section
      className="hc-section hc-section-tinted"
      aria-labelledby="capsules-heading"
    >
      <div className="hc-container">
        <div className="hc-section-head">
          <div>
            <span className="hc-eyebrow">CURATED CAPSULES · FOUR EXPRESSIONS</span>
            <h2 id="capsules-heading" className="hc-heading">
              Draped for Every Occasion
            </h2>
          </div>
          <p className="hc-subcopy">
            From intricate heritage medallions to understated everyday French
            crepe, each capsule balances modesty with clean tailoring.
          </p>
        </div>

        <div className="hc-capsule-grid">
          {CAPSULE_COLLECTIONS.map((capsule) => {
            const featured = catalog[capsule.productIndex] || catalog[0];
            const thumbSrc = assets
              ? assets[featured.k]?.frontUrl
              : featured.src;

            return (
              <button
                key={capsule.id}
                type="button"
                className="hc-capsule-card"
                onClick={() => navigate(`/product/${featured.id}`)}
              >
                <div className="hc-capsule-visual">
                  <span className="hc-capsule-count">{capsule.countLabel}</span>
                  <img
                    src={thumbSrc}
                    alt={capsule.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="hc-capsule-copy">
                  <div className="hc-capsule-sub">{capsule.subtitle}</div>
                  <h3 className="hc-capsule-title">{capsule.title}</h3>
                  <p className="hc-capsule-desc">{capsule.description}</p>
                  <span className="hc-capsule-cta">Explore Silhouette →</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
