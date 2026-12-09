import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, PanInfo, useReducedMotion } from 'motion/react';
import { TEAM_MEMBERS } from '../data/nurtiveData';
import { AnimatedCounter, EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

const ACCENT_MAP = {
  lime: '#c8e87b',
  violet: '#a296f8',
  mint: '#d2ccff',
};

function createPortraitPlaceholder(initials: string, accentHex: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" fill="none">
    <defs>
      <radialGradient id="g" cx="50%" cy="34%" r="65%">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#060936" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="250" fill="#090d45"/>
    <rect width="400" height="250" fill="url(#g)"/>
    <circle cx="200" cy="96" r="40" fill="#eff1ff" fill-opacity="0.12" stroke="${accentHex}" stroke-opacity="0.44" stroke-width="1.5"/>
    <path d="M122 238c0-42 35-76 78-76s78 34 78 76" fill="#eff1ff" fill-opacity="0.09" stroke="${accentHex}" stroke-opacity="0.34" stroke-width="1.5"/>
    <text x="22" y="34" fill="${accentHex}" fill-opacity="0.78" font-family="system-ui, sans-serif" font-size="13" font-weight="600" letter-spacing="1.5">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const AboutTeamSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [viewportWidth, setViewportWidth] = useState<number>(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const total = TEAM_MEMBERS.length;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      setViewportWidth(el.clientWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isLarge = viewportWidth >= 992;
  const isMedium = viewportWidth >= 576 && viewportWidth < 992;
  const gap = isLarge ? 20 : isMedium ? 18 : 14;
  const visibleFloat = isLarge ? 3.15 : isMedium ? 2.15 : 1.12;
  const slideWidth =
    viewportWidth > 0
      ? Math.round((viewportWidth - gap * (Math.floor(visibleFloat) - 1)) / visibleFloat)
      : 0;
  const stepSize = slideWidth + gap;
  const maxOffset =
    viewportWidth > 0 ? Math.max(0, total * slideWidth + (total - 1) * gap - viewportWidth) : 0;
  const maxStep =
    viewportWidth > 0 && stepSize > 0
      ? Math.min(total - 1, Math.max(0, Math.ceil(maxOffset / stepSize)))
      : total - 1;
  const clampedIdx = Math.min(activeIdx, maxStep);
  const targetX =
    viewportWidth > 0 ? -Math.min(clampedIdx * stepSize, maxOffset) : 0;

  const handlePrev = () => {
    const totalSteps = maxStep + 1;
    setActiveIdx((prev) => (Math.min(prev, maxStep) - 1 + totalSteps) % totalSteps);
  };

  const handleNext = () => {
    const totalSteps = maxStep + 1;
    setActiveIdx((prev) => (Math.min(prev, maxStep) + 1) % totalSteps);
  };

  const handleSelectStep = (idx: number) => {
    setActiveIdx(Math.min(idx, maxStep));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const totalSteps = maxStep + 1;
    if (totalSteps <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (Math.min(prev, maxStep) + 1) % totalSteps);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, clampedIdx, maxStep]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsPaused(false);
    if (info.offset.x < -50 || info.velocity.x < -260) {
      setActiveIdx((prev) => Math.min(maxStep, prev + 1));
    } else if (info.offset.x > 50 || info.velocity.x > 260) {
      setActiveIdx((prev) => Math.max(0, prev - 1));
    }
  };

  const visibleCount = isLarge ? 3 : isMedium ? 2 : 1;
  const firstVisible = Math.min(total - visibleCount + 1, clampedIdx + 1);
  const lastVisible = Math.min(total, firstVisible + visibleCount - 1);

  return (
    <section
      id="about"
      onKeyDown={handleKeyDown}
      className="position-relative overflow-hidden"
      style={{ padding: 'clamp(4.5rem, 8vw, 7rem) 0' }}
    >
      <div
        aria-hidden="true"
        className="nurtive-ambient-glow"
        style={{ backgroundColor: 'var(--nurtive-violet)' }}
      />
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {/* Top Row: Narrative + Stats */}
        <div className="row g-4 g-lg-5 align-items-end justify-content-between mb-5">
          <div className="col-12 col-lg-7">
            <Reveal direction="left" distance={64}>
              <p className="nurtive-kicker nurtive-kicker-violet mb-2">About Nurtive</p>
              <h2
                className="font-display fw-bold mb-3"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Small by design. Senior on every sprint.
              </h2>
              <p className="mb-0" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.7, fontSize: '1.05rem', maxWidth: '38rem' }}>
                Nurtive has nurtured 120+ ambitious brands since 2019. There are no account-manager
                hand-offs between you and the team building your brand—strategists, designers, and
                engineers sit in the same room on every decision.
              </p>
            </Reveal>
          </div>

          <div className="col-12 col-lg-5">
            <Reveal direction="right" distance={54} delay={0.08}>
              <div
                className="row g-3 pt-4"
                style={{ borderTop: '1px solid var(--nurtive-hair)' }}
              >
                <div className="col-4">
                  <p className="font-display fw-bold fs-3 mb-1 tabular-nums" style={{ color: 'var(--nurtive-lime)' }}>
                    <AnimatedCounter target={6} suffix="+ yrs" />
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.78rem', color: 'var(--nurtive-muted)' }}>
                    Brand &amp; web craft
                  </p>
                </div>
                <div className="col-4">
                  <p className="font-display fw-bold fs-3 mb-1 tabular-nums" style={{ color: 'var(--nurtive-violet)' }}>
                    <AnimatedCounter target={120} suffix="+" />
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.78rem', color: 'var(--nurtive-muted)' }}>
                    Brands launched
                  </p>
                </div>
                <div className="col-4">
                  <p className="font-display fw-bold fs-3 mb-1 tabular-nums" style={{ color: 'var(--nurtive-ink)' }}>
                    <AnimatedCounter target={99} suffix="%" />
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.78rem', color: 'var(--nurtive-muted)' }}>
                    Partner retention
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Multi-Card Horizontal Team Carousel */}
        <Reveal direction="up" distance={60} delay={0.1}>
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Nurtive senior team"
            className="overflow-hidden position-relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
            <motion.div
              className="d-flex align-items-stretch select-none"
              style={{
                gap: `${gap}px`,
                cursor: 'grab',
              }}
              whileTap={{ cursor: 'grabbing' }}
              drag="x"
              dragConstraints={{ left: -maxOffset, right: 0 }}
              dragElastic={0.08}
              onDragStart={() => setIsPaused(true)}
              onDragEnd={handleDragEnd}
              animate={{ x: targetX }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              {TEAM_MEMBERS.map((member, idx) => {
                const accentColor = ACCENT_MAP[member.accent];
                const portraitSrc = createPortraitPlaceholder(member.initials, accentColor);
                const isInPrimaryRange = idx >= firstVisible - 1 && idx <= lastVisible - 1;

                return (
                  <article
                    key={member.id}
                    onClick={() => {
                      if (!isInPrimaryRange) handleSelectStep(idx);
                    }}
                    className="nurtive-card nurtive-card-interactive p-4 d-flex flex-column justify-content-between shrink-0"
                    style={{
                      width: slideWidth > 0 ? `${slideWidth}px` : '100%',
                      opacity: isInPrimaryRange ? 1 : 0.62,
                      cursor: isInPrimaryRange ? 'inherit' : 'pointer',
                      transition: 'opacity 280ms ease, border-color 200ms ease, transform 200ms ease',
                    }}
                  >
                    <div>
                      <div
                        className="rounded-3 overflow-hidden mb-3"
                        style={{
                          height: '164px',
                          border: `1px solid ${accentColor}38`,
                          backgroundColor: 'var(--nurtive-bg-soft)',
                        }}
                      >
                        <img
                          src={portraitSrc}
                          alt={`${member.name} portrait placeholder`}
                          draggable={false}
                          className="w-100 h-100 object-fit-cover d-block"
                        />
                      </div>

                      <h3
                        className="font-display fw-semibold fs-5 mb-1"
                        style={{ color: 'var(--nurtive-ink)' }}
                      >
                        {member.name}
                      </h3>
                      <p
                        className="mb-3"
                        style={{ fontSize: '0.84rem', color: accentColor, fontWeight: 500 }}
                      >
                        {member.role}
                      </p>

                      <p
                        className="mb-3"
                        style={{
                          fontSize: '0.9125rem',
                          color: 'var(--nurtive-muted)',
                          lineHeight: 1.62,
                        }}
                      >
                        {member.bio}
                      </p>
                    </div>

                    <div
                      className="pt-2.5"
                      style={{ borderTop: '1px solid var(--nurtive-hair)' }}
                    >
                      <p
                        className="mb-0"
                        style={{ fontSize: '0.78rem', color: 'rgba(239, 241, 255, 0.74)' }}
                      >
                        {member.specialties.join(' · ')}
                      </p>
                    </div>
                  </article>
                );
              })}
            </motion.div>

            {/* Unified Bottom Carousel Control Bar */}
            <div
              className="d-flex flex-wrap flex-md-nowrap align-items-center justify-content-between gap-3 mt-4 pt-3"
              style={{ borderTop: '1px solid var(--nurtive-hair)' }}
            >
              <div className="d-flex align-items-center gap-2 order-2 order-md-1 min-w-0 flex-1 md:flex-initial">
                <span className="font-mono-num shrink-0" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                  <strong style={{ color: 'var(--nurtive-ink)' }}>
                    {String(firstVisible).padStart(2, '0')}–{String(lastVisible).padStart(2, '0')}
                  </strong>
                  {' / '}
                  {String(total).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="shrink-0" style={{ color: 'var(--nurtive-hair-strong)' }}>
                  ·
                </span>
                <span
                  className="font-display fw-medium text-truncate"
                  style={{ fontSize: '0.9rem', color: 'var(--nurtive-ink)' }}
                >
                  Senior team
                </span>
              </div>

              <div className="d-flex align-items-center justify-content-center gap-2 w-full md:w-auto order-1 order-md-2">
                {Array.from({ length: maxStep + 1 }).map((_, stepIdx) => {
                  const isActive = stepIdx === clampedIdx;
                  return (
                    <button
                      key={stepIdx}
                      type="button"
                      aria-label={`Show team group ${stepIdx + 1}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => handleSelectStep(stepIdx)}
                      className="border-0 p-0 rounded-pill"
                      style={{
                        width: isActive ? '28px' : '8px',
                        height: '6px',
                        backgroundColor: isActive ? 'var(--nurtive-lime)' : 'rgba(150, 157, 194, 0.35)',
                        transition: 'width 240ms cubic-bezier(0.16, 1, 0.3, 1), background-color 240ms ease',
                        cursor: 'pointer',
                      }}
                    />
                  );
                })}
              </div>

              <div className="d-flex align-items-center gap-2 shrink-0 order-3 order-md-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handlePrev}
                  aria-label="Previous team members"
                  className="btn-nurtive-outline p-0"
                  style={{ width: '44px', height: '44px' }}
                >
                  <ArrowLeft size={17} />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleNext}
                  aria-label="Next team members"
                  className="btn-nurtive-outline p-0"
                  style={{ width: '44px', height: '44px' }}
                >
                  <ArrowRight size={17} />
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

