import React from 'react';
import { ATELIER_PILLARS } from '../../constants/index.js';
import { useStore } from '../../context/StoreContext.jsx';

export default function AtelierStory() {
  const { catalog, setActiveModal } = useStore();
  const primaryPiece = catalog[6] || catalog[0];
  const secondaryPiece = catalog[8] || catalog[1];

  return (
    <section className="hc-section" aria-labelledby="atelier-story-heading">
      <div className="hc-container">
        <div className="hc-atelier-grid">
          {/* Left: Layered Editorial Frames */}
          <div className="hc-atelier-visuals">
            <div className="hc-atelier-frame is-main">
              <img
                src={primaryPiece.src}
                alt={primaryPiece.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hc-atelier-frame is-inset">
              <img
                src={secondaryPiece.src}
                alt={secondaryPiece.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hc-atelier-caption">
              <span>STUDIO CRAFT</span>
              <strong>52" – 60" Custom Hem Tailoring</strong>
            </div>
          </div>

          {/* Right: Story & Three Craft Pillars */}
          <div className="hc-atelier-content">
            <span className="hc-eyebrow">THE ATELIER · CRAFTSMANSHIP</span>
            <h2 id="atelier-story-heading" className="hc-heading">
              Cut from Medina Silk &amp; Crepe. Tailored to Your Stride.
            </h2>
            <p className="hc-atelier-lead">
              Every Hijab Culture burkha begins with breathable, full-opacity
              textiles selected for fluid vertical drape. From hand-placed
              geometric embroidery to delicate scalloped lace, every detail is
              finished to feel effortless from morning prayer to evening
              gatherings.
            </p>

            <div className="hc-pillars">
              {ATELIER_PILLARS.map((pillar) => (
                <div key={pillar.number} className="hc-pillar-row">
                  <span className="hc-pillar-num">{pillar.number}</span>
                  <div>
                    <h3 className="hc-pillar-title">{pillar.title}</h3>
                    <p className="hc-pillar-desc">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="hc-atelier-actions">
              <button
                type="button"
                className="hc-btn-primary"
                onClick={() => setActiveModal('contact')}
              >
                Book Private Fitting
              </button>
              <button
                type="button"
                className="hc-btn-outline"
                onClick={() => setActiveModal('care')}
              >
                Silk &amp; Crepe Care Guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
