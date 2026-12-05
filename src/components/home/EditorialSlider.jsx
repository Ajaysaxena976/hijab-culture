import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EDITORIAL_SLIDES } from '../../constants/index.js';
import { useStore } from '../../context/StoreContext.jsx';

function getSlidesPerView() {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 4;
}

function FeatureIcon({ idx }) {
  if (idx === 0) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M19 4C11 4 6 9 6 17c0 .6.1 1.2.2 1.8C6.8 18.9 7.4 19 8 19c8 0 11-5 11-15Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 18c3-3 6-6 9-9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 5l5 3 5-3 2 4-2 2v8H7v-8L5 9l2-4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12.2l1.8 1.8 3.4-3.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function EditorialSlider() {
  const navigate = useNavigate();
  const { catalog, assets } = useStore();
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartRef = useRef({ x: 0, y: 0, moved: false });

  const totalSlides = EDITORIAL_SLIDES.length;
  const maxIndex = Math.max(0, totalSlides - slidesPerView);

  useEffect(() => {
    const onResize = () => {
      const nextPerView = getSlidesPerView();
      setSlidesPerView(nextPerView);
      const nextMax = Math.max(0, totalSlides - nextPerView);
      setActiveIndex((prev) => Math.min(prev, nextMax));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [totalSlides]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Subtle auto-slide unless paused by user interaction
  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [goNext, isPaused, maxIndex]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      moved: false,
    };
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    const endTouch = e.changedTouches[0];
    if (!endTouch) return;
    const dx = endTouch.clientX - touchStartRef.current.x;
    const dy = endTouch.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      touchStartRef.current.moved = true;
      if (dx < 0) goNext();
      else goPrev();
    }
    setTimeout(() => {
      setIsPaused(false);
    }, 3000);
  };

  const openProduct = (piece) => {
    if (touchStartRef.current.moved) {
      touchStartRef.current.moved = false;
      return;
    }
    if (piece) {
      navigate(`/product/${piece.id}`);
    }
  };

  const trackTranslate = `translate3d(-${(activeIndex * 100) / slidesPerView}%, 0, 0)`;

  return (
    <section
      className="hc-ed-slider-section"
      aria-label="Editorial Burkha Poster Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hc-ed-viewport">
        <div
          className="hc-ed-track"
          style={{
            transform: trackTranslate,
          }}
        >
          {EDITORIAL_SLIDES.map((slide) => {
            const piece = catalog[slide.productIndex] || catalog[0];
            const asset = assets ? assets[piece.k] : null;
            const frontImg = asset ? asset.frontUrl : piece.src;
            const backImg = asset ? asset.backUrl : piece.src;

            return (
              <div
                key={slide.id}
                className="hc-ed-slide-slot"
                style={{ flex: `0 0 ${100 / slidesPerView}%` }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  className={`hc-ed-card is-${slide.variant}`}
                  aria-label={`${piece.name} — View product`}
                  onClick={() => openProduct(piece)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProduct(piece);
                    }
                  }}
                >
                  {/* Variant 1: Smart Casual Dual Front/Back (Stone) */}
                  {slide.variant === 'stone-dual' && (
                    <>
                      <div className="hc-ed-stone-top">
                        <span className="hc-ed-micro">{slide.eyebrow}</span>
                        <div className="hc-ed-stone-title">
                          <span>{slide.titleTop}</span>
                          <strong>{slide.titleMain}</strong>
                        </div>
                      </div>
                      <div className="hc-ed-dual-imgs">
                        <img
                          src={frontImg}
                          alt={`${piece.name} front`}
                          className="hc-ed-dual-front"
                          referrerPolicy="no-referrer"
                        />
                        <img
                          src={backImg}
                          alt={`${piece.name} back`}
                          className="hc-ed-dual-back"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="hc-ed-pill-cta is-dark">
                        {slide.cta}
                      </span>
                    </>
                  )}

                  {/* Variant 2: Bronze Heritage with Feature Icons */}
                  {slide.variant === 'bronze-features' && (
                    <>
                      <div className="hc-ed-bronze-head">
                        <span className="hc-ed-arabic">{slide.arabicMark}</span>
                        <span className="hc-ed-bronze-eyebrow">
                          {slide.eyebrow}
                        </span>
                        <div className="hc-ed-bronze-title">
                          <span>{slide.titleTop}</span>
                          <strong>{slide.titleMain}</strong>
                        </div>
                        <p className="hc-ed-bronze-sub">{slide.subtitle}</p>
                      </div>

                      <div className="hc-ed-bronze-body">
                        <ul className="hc-ed-features">
                          {slide.features.map((feat, fIdx) => (
                            <li key={feat}>
                              <span className="hc-ed-feat-icon">
                                <FeatureIcon idx={fIdx} />
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                        <img
                          src={frontImg}
                          alt={piece.name}
                          className="hc-ed-bronze-img"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="hc-ed-bronze-foot">
                        {slide.footerNote}
                      </span>
                    </>
                  )}

                  {/* Variant 3: Oxblood Bold "NO COMPROMISE" */}
                  {slide.variant === 'oxblood-bold' && (
                    <>
                      <div className="hc-ed-ox-type" aria-hidden="true">
                        <span className="hc-ed-ox-no">{slide.bigWord}</span>
                        <span className="hc-ed-ox-sub">{slide.bigSub}</span>
                      </div>
                      <div className="hc-ed-ox-sides">
                        <span>{slide.leftNote}</span>
                        <span>{slide.rightNote}</span>
                      </div>
                      <img
                        src={frontImg}
                        alt={piece.name}
                        className="hc-ed-center-img"
                        referrerPolicy="no-referrer"
                      />
                      <div className="hc-ed-ox-bottom">
                        <span>{slide.bottomLeft}</span>
                        <span>{slide.bottomRight}</span>
                      </div>
                    </>
                  )}

                  {/* Variant 4: Slate Serif "Less Noise, More Modesty." */}
                  {slide.variant === 'slate-serif' && (
                    <>
                      <img
                        src={frontImg}
                        alt={piece.name}
                        className="hc-ed-slate-img"
                        referrerPolicy="no-referrer"
                      />
                      <div className="hc-ed-slate-overlay">
                        <h3 className="hc-ed-slate-serif">
                          {slide.serifLine1}
                          <br />
                          {slide.serifLine2}
                        </h3>
                        <span className="hc-ed-pill-cta is-light">
                          {slide.cta}
                        </span>
                      </div>
                    </>
                  )}

                  {/* Variant 5 & 6: Taupe & Obsidian Poster Cards */}
                  {(slide.variant === 'taupe-editorial' ||
                    slide.variant === 'obsidian-gold') && (
                    <>
                      <div className="hc-ed-poster-top">
                        <span className="hc-ed-micro">{slide.eyebrow}</span>
                        <div className="hc-ed-poster-title">
                          <span>{slide.titleTop}</span>
                          <strong>{slide.titleMain}</strong>
                        </div>
                      </div>
                      <img
                        src={frontImg}
                        alt={piece.name}
                        className="hc-ed-center-img is-lower"
                        referrerPolicy="no-referrer"
                      />
                      <span
                        className={`hc-ed-pill-cta ${
                          slide.variant === 'obsidian-gold'
                            ? 'is-light'
                            : 'is-dark'
                        }`}
                      >
                        {slide.cta}
                      </span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Circular Prev / Next Navigation Arrows */}
        <button
          type="button"
          className="hc-ed-arrow is-prev"
          aria-label="Previous slide"
          onClick={goPrev}
        >
          ‹
        </button>
        <button
          type="button"
          className="hc-ed-arrow is-next"
          aria-label="Next slide"
          onClick={goNext}
        >
          ›
        </button>

        {/* Bottom Pill-Dot Indicators */}
        <div className="hc-ed-dots" role="tablist" aria-label="Slider pages">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Slide ${idx + 1}`}
              className={`hc-ed-dot${activeIndex === idx ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
