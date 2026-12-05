import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CLIENT_NOTES, SITE_CONTENT } from '../../constants/index.js';
import { useStore } from '../../context/StoreContext.jsx';

export default function LookbookSection() {
  const navigate = useNavigate();
  const { catalog } = useStore();
  const galleryPieces = [catalog[0], catalog[3], catalog[5], catalog[7]].filter(
    Boolean
  );

  return (
    <section
      className="hc-section hc-section-tinted"
      aria-labelledby="lookbook-heading"
    >
      <div className="hc-container">
        <div className="hc-section-head">
          <div>
            <span className="hc-eyebrow">
              COMMUNITY &amp; LOOKBOOK · {SITE_CONTENT.instagramHandle}
            </span>
            <h2 id="lookbook-heading" className="hc-heading">
              Worn with Grace — Inside the Salon
            </h2>
          </div>

          <a
            href={SITE_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hc-ig-btn"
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
            <span>Follow {SITE_CONTENT.instagramHandle}</span>
          </a>
        </div>

        {/* 4 Lookbook Tiles */}
        <div className="hc-lookbook-grid">
          {galleryPieces.map((piece) => (
            <button
              key={piece.id}
              type="button"
              className="hc-lookbook-tile"
              onClick={() => navigate(`/product/${piece.id}`)}
            >
              <img
                src={piece.src}
                alt={piece.name}
                referrerPolicy="no-referrer"
              />
              <div className="hc-lookbook-overlay">
                <span>{piece.category}</span>
                <strong>{piece.name}</strong>
              </div>
            </button>
          ))}
        </div>

        {/* 3 Client Reflections */}
        <div className="hc-notes-grid">
          {CLIENT_NOTES.map((note, idx) => (
            <blockquote key={idx} className="hc-note-card">
              <p className="hc-note-quote">&ldquo;{note.quote}&rdquo;</p>
              <footer className="hc-note-meta">
                <strong>{note.author}</strong>
                <span>{note.piece}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
