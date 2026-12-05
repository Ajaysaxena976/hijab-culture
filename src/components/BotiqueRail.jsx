import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RAIL_ORDER,
  SHEET_FRONT_W,
  SHEET_SIDE_W,
  SITE_CONTENT,
  TAG_ROTATIONS,
  TARGET_GARMENT_SHEET_H,
} from '../constants/index.js';
import { useStore } from '../context/StoreContext.jsx';
import { clamp, formatMoney } from '../utils/format.js';

export default function BotiqueRail({
  eyebrowLeft = SITE_CONTENT.eyebrowLeft,
  eyebrowRight = SITE_CONTENT.eyebrowRight,
  headlineWords = SITE_CONTENT.headlineWords,
}) {
  const navigate = useNavigate();
  const {
    catalog,
    assets,
    activeModal,
    setActiveModal,
    drawerOpen,
    setDrawerOpen,
    railScrollAction,
  } = useStore();

  const [introDone, setIntroDone] = useState(false);
  const [hoveredRailIdx, setHoveredRailIdx] = useState(null);
  const [isTouchEnv, setIsTouchEnv] = useState(false);

  // DOM refs for direct 60fps transforms without React re-renders
  const scrollTrackRef = useRef(null);
  const stageRef = useRef(null);
  const railInteractiveRef = useRef(null);
  const railZoneRef = useRef(null);
  const shadowPathRef = useRef(null);
  const tubePathRef = useRef(null);
  const hiPathRef = useRef(null);
  const progressThumbRef = useRef(null);
  const garmentRefs = useRef([]);
  const dropRefs = useRef([]);
  const swayRefs = useRef([]);
  const headlineWordRefs = useRef([]);
  const footerLeftRef = useRef(null);
  const progressWrapRef = useRef(null);
  const footerRightRef = useRef(null);

  // Physics & layout state in mutable ref
  const phys = useRef({
    u: 1,
    isMobile: false,
    railTop: 270,
    railSag: 74,
    gap: 121,
    gs: 0.455,
    start: 113,
    pageW: 1440,
    pageH: 900,
    target: 0,
    cur: 0,
    vel: 0,
    maxScroll: 1000,
    lastTrackH: 0,
    swayA: new Float64Array(RAIL_ORDER.length),
    swayV: new Float64Array(RAIL_ORDER.length),
    offsets: new Float64Array(RAIL_ORDER.length),
    hovered: null,
    dragging: false,
    dragMoved: false,
    pointerDown: false,
    dragStartX: 0,
    dragStartTarget: 0,
    lastPointerX: 0,
    lastPointerT: 0,
    releaseVel: 0,
    reducedMotion: false,
  });

  const drawerOpenRef = useRef(drawerOpen);
  drawerOpenRef.current = drawerOpen;
  const activeModalRef = useRef(activeModal);
  activeModalRef.current = activeModal;

  const getPageEl = useCallback(() => {
    return scrollTrackRef.current?.closest('.page') || null;
  }, []);

  const syncTrackHeight = useCallback(() => {
    const p = phys.current;
    const trackEl = scrollTrackRef.current;
    if (!trackEl) return;
    const nextH = Math.round(p.pageH + p.maxScroll);
    if (Math.abs(nextH - p.lastTrackH) > 1) {
      p.lastTrackH = nextH;
      trackEl.style.height = `${nextH}px`;
    }
  }, []);

  const setRailAndPageScroll = useCallback(
    (nextPos, smooth = false) => {
      const p = phys.current;
      const clamped = clamp(nextPos, 0, p.maxScroll);
      p.target = clamped;
      const pageEl = getPageEl();
      if (pageEl) {
        if (smooth) {
          pageEl.scrollTo({ top: clamped, behavior: 'smooth' });
        } else {
          pageEl.scrollTop = clamped;
        }
      }
    },
    [getPageEl]
  );

  const railY = useCallback((x) => {
    const p = phys.current;
    const w = Math.max(1, p.pageW);
    const t = (x - w / 2) / (w / 2);
    return (p.railTop + p.railSag * (1 - t * t)) * p.u;
  }, []);

  const readLayoutMetrics = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!vw || !vh) return;
    const p = phys.current;
    const isMobile = vw <= 820;
    const u = isMobile
      ? Math.min(vw / 390, vh / 780)
      : Math.min(vw / 1440, vh / 900);
    p.u = u;
    p.isMobile = isMobile;
    document.documentElement.style.setProperty('--u', `${u}px`);

    const cs = getComputedStyle(document.documentElement);
    p.railTop =
      parseFloat(cs.getPropertyValue('--rail-top')) || (isMobile ? 292 : 270);
    p.railSag =
      parseFloat(cs.getPropertyValue('--rail-sag')) || (isMobile ? 30 : 74);
    p.gap = parseFloat(cs.getPropertyValue('--gap')) || (isMobile ? 80 : 121);
    p.gs = parseFloat(cs.getPropertyValue('--gs')) || (isMobile ? 0.3 : 0.455);
    p.start =
      parseFloat(cs.getPropertyValue('--start')) || (isMobile ? 46 : 113);

    const stageRect = stageRef.current
      ? stageRef.current.getBoundingClientRect()
      : { width: vw, height: vh };
    p.pageW = stageRect.width || vw;
    p.pageH = stageRect.height || vh;
    p.maxScroll = Math.max(
      0,
      (2 * p.start + (RAIL_ORDER.length - 1) * p.gap) * u - p.pageW
    );
    syncTrackHeight();

    const pageEl = getPageEl();
    if (pageEl) {
      p.target = clamp(pageEl.scrollTop, 0, p.maxScroll);
    } else {
      p.target = clamp(p.target, 0, p.maxScroll);
    }
    p.cur = clamp(p.cur, 0, p.maxScroll);
  }, [getPageEl, syncTrackHeight]);

  const drawRailSvg = useCallback(() => {
    const p = phys.current;
    const w = stageRef.current
      ? stageRef.current.getBoundingClientRect().width
      : window.innerWidth;
    if (!w) return;
    p.pageW = w;
    p.maxScroll = Math.max(
      0,
      (2 * p.start + (RAIL_ORDER.length - 1) * p.gap) * p.u - w
    );
    syncTrackHeight();

    const y0 = railY(0);
    const yMid = railY(w / 2);
    const yc = 2 * yMid - y0;
    const u = p.u;

    if (shadowPathRef.current) {
      const sy0 = y0 + 4 * u;
      const syc = yc + 4 * u;
      shadowPathRef.current.setAttribute(
        'd',
        `M0 ${sy0} Q ${w / 2} ${syc} ${w} ${sy0}`
      );
      shadowPathRef.current.setAttribute('stroke-width', `${3 * u}`);
    }
    if (tubePathRef.current) {
      tubePathRef.current.setAttribute(
        'd',
        `M0 ${y0} Q ${w / 2} ${yc} ${w} ${y0}`
      );
      tubePathRef.current.setAttribute('stroke-width', `${5.2 * u}`);
    }
    if (hiPathRef.current) {
      const hy0 = y0 - 1.3 * u;
      const hyc = yc - 1.3 * u;
      hiPathRef.current.setAttribute(
        'd',
        `M0 ${hy0} Q ${w / 2} ${hyc} ${w} ${hy0}`
      );
      hiPathRef.current.setAttribute('stroke-width', `${1.1 * u}`);
    }
  }, [railY, syncTrackHeight]);

  const clearHover = useCallback(() => {
    phys.current.hovered = null;
    setHoveredRailIdx(null);
  }, []);

  // Listen to motion & touch environment preferences
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    phys.current.reducedMotion = motionQuery.matches;
    const touchQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    setIsTouchEnv(touchQuery.matches);

    const onMotionChange = (e) => {
      phys.current.reducedMotion = e.matches;
    };
    const onTouchChange = (e) => {
      setIsTouchEnv(e.matches);
    };
    motionQuery.addEventListener?.('change', onMotionChange);
    touchQuery.addEventListener?.('change', onTouchChange);

    return () => {
      motionQuery.removeEventListener?.('change', onMotionChange);
      touchQuery.removeEventListener?.('change', onTouchChange);
    };
  }, []);

  // Respond to Navbar rail scroll triggers ("Home" / "The Rail")
  useEffect(() => {
    if (!railScrollAction) return;
    const p = phys.current;
    if (railScrollAction.mode === 'start') {
      setRailAndPageScroll(0, true);
    } else if (railScrollAction.mode === 'center') {
      setRailAndPageScroll(p.maxScroll * 0.45, true);
    }
  }, [railScrollAction, setRailAndPageScroll]);

  // Sync vertical page scrollTop -> horizontal rail position (Desktop & Mobile)
  useEffect(() => {
    const pageEl = getPageEl();
    if (!pageEl) return;

    const onPageScroll = () => {
      const p = phys.current;
      p.target = clamp(pageEl.scrollTop, 0, p.maxScroll);
    };

    onPageScroll();
    pageEl.addEventListener('scroll', onPageScroll, { passive: true });
    return () => {
      pageEl.removeEventListener('scroll', onPageScroll);
    };
  }, [getPageEl]);

  // Run load intro animation sequence once assets are ready
  useEffect(() => {
    if (!assets || introDone) return;
    setIntroDone(true);
    document.documentElement.classList.remove('is-loading');

    if (phys.current.reducedMotion) return;

    const u = phys.current.u;

    dropRefs.current.forEach((el, i) => {
      if (!el) return;
      el.animate(
        [
          {
            transform: `translateY(${-42 * u}px)`,
            opacity: 0,
            filter: 'blur(6px)',
          },
          {
            transform: 'translateY(0px)',
            opacity: 1,
            filter: 'blur(0px)',
          },
        ],
        {
          duration: 620,
          delay: i * 70,
          easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)',
          fill: 'backwards',
        }
      );

      setTimeout(() => {
        if (!phys.current.reducedMotion) {
          phys.current.swayV[i] += i % 2 === 0 ? 1.6 : -1.6;
        }
      }, i * 70 + 420);
    });

    headlineWordRefs.current.forEach((el, j) => {
      if (!el) return;
      el.animate(
        [
          {
            filter: 'blur(12px)',
            opacity: 0,
            transform: `translateY(${6 * u}px)`,
          },
          {
            filter: 'blur(0px)',
            opacity: 1,
            transform: 'translateY(0px)',
          },
        ],
        {
          duration: 820,
          delay: 60 + j * 110,
          easing: 'cubic-bezier(0.25, 0.8, 0.3, 1)',
          fill: 'backwards',
        }
      );
    });

    const footerTargets = [
      { ref: footerLeftRef.current, delay: 600 },
      { ref: progressWrapRef.current, delay: 680 },
      { ref: footerRightRef.current, delay: 760 },
    ];
    footerTargets.forEach(({ ref, delay }) => {
      if (!ref) return;
      ref.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 420,
        delay,
        easing: 'ease-out',
        fill: 'backwards',
      });
    });
  }, [assets, introDone]);

  // Main requestAnimationFrame loop: inertia scroll, damped pendulum sway, neighbor parting, SVG rail redraw
  useEffect(() => {
    readLayoutMetrics();
    drawRailSvg();

    const onResize = () => {
      readLayoutMetrics();
      drawRailSvg();
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(3, (now - lastTime) / 16.667 || 1);
      lastTime = now;

      const p = phys.current;
      drawRailSvg();

      const pageEl = getPageEl();
      if (pageEl && !p.dragging) {
        p.target = clamp(pageEl.scrollTop, 0, p.maxScroll);
      }

      const prevCur = p.cur;
      p.target = clamp(p.target, 0, p.maxScroll);
      p.cur += (p.target - p.cur) * (1 - Math.pow(1 - 0.14, dt));
      p.vel = (p.cur - prevCur) / Math.max(0.1, dt);

      const u = p.u;
      const hov = p.hovered;
      const spreadScale = (p.gs / 0.48) * u;
      const spreadTable = [0, 50, 24, 9, 0];

      for (let i = 0; i < RAIL_ORDER.length; i++) {
        let targetOffset = 0;
        if (hov !== null) {
          const d = i - hov;
          const absD = Math.min(Math.abs(d), 4);
          targetOffset = Math.sign(d) * spreadTable[absD] * spreadScale;
        }
        p.offsets[i] +=
          (targetOffset - p.offsets[i]) * (1 - Math.pow(1 - 0.16, dt));

        const x = (p.start + i * p.gap) * u - p.cur + p.offsets[i];
        const y = railY(x) - 3 * u;

        const gEl = garmentRefs.current[i];
        if (gEl) {
          gEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }

        const sEl = swayRefs.current[i];
        if (sEl) {
          if (p.reducedMotion) {
            p.swayA[i] = 0;
            p.swayV[i] = 0;
            sEl.style.transform = 'rotate(0deg)';
          } else {
            const targetAngle = clamp(-p.vel * 0.22, -7, 7);
            p.swayV[i] += (targetAngle - p.swayA[i]) * 0.05 * dt;
            p.swayV[i] *= Math.pow(0.88, dt);
            p.swayA[i] += p.swayV[i] * dt;
            sEl.style.transform = `rotate(${p.swayA[i]}deg)`;
          }
        }
      }

      if (progressThumbRef.current) {
        const ratio = p.maxScroll > 0 ? clamp(p.cur / p.maxScroll, 0, 1) : 0;
        progressThumbRef.current.style.left = `${ratio * 42}%`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [drawRailSvg, getPageEl, railY, readLayoutMetrics]);

  // Native non-passive touch handler on mobile:
  // - Vertical finger swipe naturally scrolls .page (driving the sticky rail first, then scrolling to New Arrivals & Footer)
  // - Horizontal finger swipe ALSO scrolls the rail & syncs .page.scrollTop
  useEffect(() => {
    const el = railInteractiveRef.current;
    if (!el) return;

    let touchActive = false;
    let startX = 0;
    let startY = 0;
    let startTarget = 0;
    let lockAxis = null; // 'h' | 'v' | null
    let lastX = 0;
    let lastT = 0;
    let vel = 0;

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const p = phys.current;
      touchActive = true;
      lockAxis = null;
      startX = t.clientX;
      startY = t.clientY;
      startTarget = p.target;
      lastX = t.clientX;
      lastT = performance.now();
      vel = 0;
      p.dragMoved = false;
    };

    const onTouchMove = (e) => {
      if (!touchActive || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (!lockAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        lockAxis = Math.abs(dx) >= Math.abs(dy) ? 'h' : 'v';
        if (lockAxis === 'h') {
          phys.current.dragging = true;
          phys.current.dragMoved = true;
          clearHover();
        } else {
          phys.current.dragMoved = true;
          clearHover();
        }
      }

      if (lockAxis === 'h') {
        e.preventDefault();
        const now = performance.now();
        const dtMs = Math.max(1, now - lastT);
        vel = (t.clientX - lastX) / dtMs;
        lastX = t.clientX;
        lastT = now;
        setRailAndPageScroll(startTarget - dx * 1.3);
      }
    };

    const onTouchEnd = () => {
      if (!touchActive) return;
      touchActive = false;
      const p = phys.current;
      if (lockAxis === 'h') {
        p.dragging = false;
        setRailAndPageScroll(p.target - vel * 260, true);
      }
      setTimeout(() => {
        p.dragMoved = false;
      }, 60);
      lockAxis = null;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [clearHover, setRailAndPageScroll]);

  // Horizontal trackpad / shift-wheel & keyboard arrow navigation (synced with page scroll)
  useEffect(() => {
    const onWheel = (e) => {
      if (activeModalRef.current || drawerOpenRef.current) return;
      const isHorizontalIntent =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontalIntent) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      setRailAndPageScroll(phys.current.target + delta * 0.9);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeModalRef.current) {
          setActiveModal(null);
          return;
        }
        if (drawerOpenRef.current) {
          setDrawerOpen(false);
        }
        return;
      }
      if (activeModalRef.current || drawerOpenRef.current) return;
      if (e.key === 'ArrowRight') {
        setRailAndPageScroll(
          phys.current.target + phys.current.gap * phys.current.u,
          true
        );
      } else if (e.key === 'ArrowLeft') {
        setRailAndPageScroll(
          phys.current.target - phys.current.gap * phys.current.u,
          true
        );
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [setActiveModal, setDrawerOpen, setRailAndPageScroll]);

  // Desktop mouse drag + fling inertia (synced with page scrollTop)
  const onRailPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest('.footer-right, .progress-controls')) return;
    const p = phys.current;
    p.pointerDown = true;
    p.dragging = false;
    p.dragMoved = false;
    p.dragStartX = e.clientX;
    p.dragStartTarget = p.target;
    p.lastPointerX = e.clientX;
    p.lastPointerT = performance.now();
    p.releaseVel = 0;
  };

  const onRailPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const p = phys.current;
    if (!p.pointerDown) return;
    const dx = e.clientX - p.dragStartX;
    if (!p.dragging && Math.abs(dx) > 6) {
      p.dragging = true;
      p.dragMoved = true;
      clearHover();
      railZoneRef.current?.classList.add('is-dragging');
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if unavailable
      }
    }
    if (p.dragging) {
      const now = performance.now();
      const dtMs = Math.max(1, now - p.lastPointerT);
      p.releaseVel = (e.clientX - p.lastPointerX) / dtMs;
      p.lastPointerX = e.clientX;
      p.lastPointerT = now;
      setRailAndPageScroll(p.dragStartTarget - dx * 1.15);
    }
  };

  const onRailPointerUp = (e) => {
    if (e.pointerType !== 'mouse') return;
    const p = phys.current;
    if (!p.pointerDown) return;
    p.pointerDown = false;
    if (p.dragging) {
      p.dragging = false;
      railZoneRef.current?.classList.remove('is-dragging');
      setRailAndPageScroll(p.target - p.releaseVel * 260, true);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    setTimeout(() => {
      p.dragMoved = false;
    }, 60);
  };

  const stepRail = (direction) => {
    const p = phys.current;
    const step = p.gap * p.u * 2.5 * direction;
    setRailAndPageScroll(p.target + step, true);
  };

  const onHitEnter = (i, e) => {
    if (e.pointerType !== 'mouse') return;
    const p = phys.current;
    if (p.dragging) return;
    p.hovered = i;
    setHoveredRailIdx(i);
  };

  const onHitLeave = (i, e) => {
    if (e.pointerType !== 'mouse') return;
    if (phys.current.hovered === i) {
      clearHover();
    }
  };

  const onHitClick = (i) => {
    const p = phys.current;
    if (p.dragMoved) return;
    const piece = catalog[RAIL_ORDER[i]];
    if (!piece) return;

    if (isTouchEnv) {
      if (p.hovered !== i) {
        p.hovered = i;
        setHoveredRailIdx(i);
        return;
      }
    }

    clearHover();
    navigate(`/product/${piece.id}`);
  };

  const hoveredPiece =
    hoveredRailIdx !== null ? catalog[RAIL_ORDER[hoveredRailIdx]] : null;

  return (
    <div ref={scrollTrackRef} className="rail-scroll-track">
      <section ref={stageRef} className="stage" aria-label="Curved burkha rail">
        {/* Editorial Eyebrow & Headline */}
        <div className="eyebrow">
          <span className="eyebrow-left">{eyebrowLeft}</span>
          <span className="eyebrow-div" aria-hidden="true" />
          <span className="eyebrow-right">{eyebrowRight}</span>
        </div>

        <h1 className="headline">
          {headlineWords.map((word, j) => (
            <span
              key={word + j}
              ref={(el) => {
                headlineWordRefs.current[j] = el;
              }}
              className={`headline-word headline-word-${Math.min(j, 3)}`}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Interactive Rail Wrapper */}
        <div
          ref={railInteractiveRef}
          className="rail-interactive"
          onPointerDown={onRailPointerDown}
          onPointerMove={onRailPointerMove}
          onPointerUp={onRailPointerUp}
          onPointerCancel={onRailPointerUp}
        >
          <div ref={railZoneRef} className="rail-zone" />

          {/* Curved Gold Rail SVG */}
          <svg className="rail-svg" aria-hidden="true">
            <defs>
              <linearGradient
                id="mv-gold-tube"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#E9DCBC" />
                <stop offset="45%" stopColor="#C2A877" />
                <stop offset="100%" stopColor="#7F6743" />
              </linearGradient>
            </defs>
            <path
              ref={shadowPathRef}
              fill="none"
              stroke="rgba(80, 60, 35, 0.12)"
              strokeLinecap="round"
            />
            <path
              ref={tubePathRef}
              fill="none"
              stroke="url(#mv-gold-tube)"
              strokeLinecap="round"
            />
            <path
              ref={hiPathRef}
              fill="none"
              stroke="rgba(255, 247, 226, 0.85)"
              strokeLinecap="round"
            />
          </svg>

          {/* 20 Hanging Burkhas */}
          <div className="garments-layer">
            {RAIL_ORDER.map((k, i) => {
              const piece = catalog[k];
              const asset = assets ? assets[k] : null;
              const sheetH = asset ? asset.height : TARGET_GARMENT_SHEET_H;
              const rot = TAG_ROTATIONS[i % TAG_ROTATIONS.length];
              const isHov = hoveredRailIdx === i;

              const sideStyle = asset
                ? {
                    width: `calc(${SHEET_SIDE_W} * var(--gs) * var(--u))`,
                    height: `calc(${sheetH + 6} * var(--gs) * var(--u))`,
                    left: `calc(${-SHEET_SIDE_W / 2} * var(--gs) * var(--u))`,
                    backgroundImage: `url(${asset.sideUrl})`,
                    backgroundSize: '100% 100%',
                  }
                : {};

              const frontStyle = asset
                ? {
                    width: `calc(${SHEET_FRONT_W} * var(--gs) * var(--u))`,
                    height: `calc(${sheetH + 6} * var(--gs) * var(--u))`,
                    left: `calc(${-SHEET_FRONT_W / 2} * var(--gs) * var(--u))`,
                    backgroundImage: `url(${asset.frontUrl})`,
                    backgroundSize: '100% 100%',
                  }
                : {};

              return (
                <div
                  key={i}
                  ref={(el) => {
                    garmentRefs.current[i] = el;
                  }}
                  className={`g${isHov ? ' hov' : ''}`}
                >
                  <div
                    ref={(el) => {
                      dropRefs.current[i] = el;
                    }}
                    className="drop"
                  >
                    <div
                      ref={(el) => {
                        swayRefs.current[i] = el;
                      }}
                      className="sway"
                    >
                      <div className="lift">
                        <div className="face face-side" style={sideStyle} />
                        <div className="face face-front" style={frontStyle} />
                        <div
                          className="tag"
                          style={{ transform: `rotate(${rot}deg)` }}
                          aria-hidden="true"
                        >
                          Rs.{piece.price}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="g-shadow"
                    style={{
                      top: `calc((${sheetH + 6} * var(--gs) + 4) * var(--u))`,
                      width: `calc(110 * (var(--gs) / 0.48) * var(--u))`,
                    }}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    className="hit"
                    aria-label={`${piece.name}, ${formatMoney(piece.price)}`}
                    style={{
                      width: `calc(var(--gap) * var(--u))`,
                      height: `calc(${sheetH + 6} * var(--gs) * var(--u))`,
                    }}
                    onPointerEnter={(e) => onHitEnter(i, e)}
                    onPointerLeave={(e) => onHitLeave(i, e)}
                    onClick={() => onHitClick(i)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div ref={footerLeftRef} className="footer-left">
          <div className={`hint-line${hoveredPiece ? ' is-hidden' : ''}`}>
            <span className="hint-rule" aria-hidden="true" />
            <span>
              {isTouchEnv
                ? 'Scroll or swipe rail · tap to preview, tap again for details'
                : 'Scroll down or drag rail · click a piece for details'}
            </span>
          </div>

          <div
            className={`hover-label${hoveredPiece ? ' is-visible' : ''}`}
            aria-live="polite"
          >
            <span className="hover-label-name">
              {hoveredPiece ? hoveredPiece.name : ''}
            </span>
            <span className="hover-label-price">
              {hoveredPiece ? formatMoney(hoveredPiece.price) : ''}
            </span>
          </div>
        </div>

        <div ref={progressWrapRef} className="progress-controls">
          <button
            type="button"
            className="rail-step-btn"
            aria-label="Scroll rail left"
            onClick={() => stepRail(-1)}
          >
            ‹
          </button>
          <div className="progress-wrap" aria-hidden="true">
            <div ref={progressThumbRef} className="progress-thumb" />
          </div>
          <button
            type="button"
            className="rail-step-btn"
            aria-label="Scroll rail right"
            onClick={() => stepRail(1)}
          >
            ›
          </button>
        </div>

        <div ref={footerRightRef} className="footer-right">
          <button
            type="button"
            className="shop-link"
            onClick={() => setActiveModal('collection')}
          >
            <span>Shop the Collection</span>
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
      </section>
    </div>
  );
}
