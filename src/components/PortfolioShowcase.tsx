import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { AnimatePresence, motion, PanInfo, useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROJECTS, ProjectCase } from '../data/nurtiveData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface PortfolioShowcaseProps {
  onStartSimilar: (projectTitle: string) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onStartSimilar }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [selectedCase, setSelectedCase] = useState<ProjectCase | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [viewportWidth, setViewportWidth] = useState<number>(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const activeProject = PORTFOLIO_PROJECTS[activeIndex];
  const total = PORTFOLIO_PROJECTS.length;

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

  const isDesktopCarousel = viewportWidth >= 768;
  const gap = isDesktopCarousel ? 24 : 16;
  const slideWidth =
    viewportWidth > 0
      ? isDesktopCarousel
        ? Math.round(viewportWidth * 0.86)
        : viewportWidth
      : 0;
  const maxOffset =
    viewportWidth > 0 ? Math.max(0, total * slideWidth + (total - 1) * gap - viewportWidth) : 0;
  const targetX =
    viewportWidth > 0 ? -Math.min(activeIndex * (slideWidth + gap), maxOffset) : 0;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelectIndex = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  useEffect(() => {
    if (isPaused || prefersReduced || selectedCase !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, selectedCase, activeIndex, total]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsPaused(false);
    if (info.offset.x < -55 || info.velocity.x < -280) {
      setActiveIndex((prev) => Math.min(total - 1, prev + 1));
    } else if (info.offset.x > 55 || info.velocity.x > 280) {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      id="work"
      onKeyDown={handleKeyDown}
      className="position-relative overflow-hidden"
      style={{ padding: 'clamp(4.5rem, 8vw, 7rem) 0' }}
    >
      {/* Soft adaptive ambient glow tinted by the active project's accent */}
      <div
        aria-hidden="true"
        className="nurtive-ambient-glow"
        style={{
          backgroundColor: activeProject.visualTheme.accentHex,
          transition: 'background-color 480ms ease',
        }}
      />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-end justify-content-between g-4 mb-4 mb-lg-5">
          <div className="col-12 col-lg-8">
            <Reveal direction="left" distance={60}>
              <p className="nurtive-kicker mb-2">Selected Work</p>
              <h2
                className="font-display fw-bold mb-3"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Visit our clients&apos; flagship launches
              </h2>
              <p className="mb-0" style={{ color: 'var(--nurtive-muted)', maxWidth: '38rem', fontSize: '1.05rem' }}>
                Explore interactive case spotlights across branding, demand marketing, and fast custom web builds.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal Peek Carousel */}
        <Reveal direction="up" distance={64} delay={0.1}>
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Flagship client launches"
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
              transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
            >
              {PORTFOLIO_PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={project.id}
                    onClick={() => {
                      if (!isActive) handleSelectIndex(idx);
                    }}
                    className="nurtive-card overflow-hidden p-3 p-md-4 p-lg-5 shrink-0"
                    style={{
                      width: slideWidth > 0 ? `${slideWidth}px` : '100%',
                      opacity: isActive ? 1 : 0.45,
                      transform: isActive ? 'scale(1)' : 'scale(0.985)',
                      borderColor: isActive ? 'rgba(200, 232, 123, 0.24)' : 'var(--nurtive-hair)',
                      cursor: isActive ? 'inherit' : 'pointer',
                      transition: 'opacity 320ms ease, transform 320ms cubic-bezier(0.16, 1, 0.3, 1), border-color 320ms ease',
                    }}
                  >
                    <div className="row g-4 g-lg-5 align-items-stretch">
                      {/* Left: Browser/Editorial Device Viewport */}
                      <div className="col-12 col-lg-7 d-flex">
                        <div
                          className="w-100 rounded-4 overflow-hidden d-flex flex-column position-relative"
                          style={{
                            border: '1px solid var(--nurtive-hair)',
                            background: project.visualTheme.gradient,
                            minHeight: '340px',
                            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                          }}
                        >
                          <div
                            className="d-flex align-items-center justify-content-between px-3 py-2.5"
                            style={{
                              backgroundColor: 'rgba(3, 5, 39, 0.78)',
                              borderBottom: '1px solid var(--nurtive-hair)',
                            }}
                          >
                            <div className="d-flex align-items-center gap-1.5" aria-hidden="true">
                              <span
                                className="rounded-circle"
                                style={{ width: '8px', height: '8px', backgroundColor: 'rgba(239,241,255,0.22)' }}
                              />
                              <span
                                className="rounded-circle"
                                style={{ width: '8px', height: '8px', backgroundColor: 'rgba(239,241,255,0.22)' }}
                              />
                              <span
                                className="rounded-circle"
                                style={{ width: '8px', height: '8px', backgroundColor: 'rgba(239,241,255,0.22)' }}
                              />
                            </div>
                            <span className="font-mono-num" style={{ fontSize: '0.75rem', color: 'var(--nurtive-muted)' }}>
                              {project.domain}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: project.visualTheme.accentHex }}>
                              {project.year}
                            </span>
                          </div>

                          <div className="position-relative flex-grow-1 d-flex align-items-center justify-content-center overflow-hidden">
                            {project.image && !imgErrors[project.id] ? (
                              <>
                                <img
                                  src={project.image}
                                  alt={`${project.client} — ${project.discipline} showcase`}
                                  referrerPolicy="no-referrer"
                                  draggable={false}
                                  onError={() => setImgErrors((prev) => ({ ...prev, [project.id]: true }))}
                                  className="w-100 h-100 object-fit-cover"
                                  style={{ minHeight: '310px', maxHeight: '410px' }}
                                />
                                <div
                                  aria-hidden="true"
                                  className="position-absolute start-0 end-0 bottom-0 pointer-events-none"
                                  style={{
                                    height: '42%',
                                    background:
                                      'linear-gradient(to top, rgba(3, 5, 39, 0.85) 0%, rgba(3, 5, 39, 0.35) 55%, transparent 100%)',
                                  }}
                                />
                                <div
                                  className="position-absolute start-0 end-0 bottom-0 p-3 p-md-4 d-flex align-items-end justify-content-between pointer-events-none"
                                  style={{ zIndex: 1 }}
                                >
                                  <span className="font-mono-num" style={{ fontSize: '0.75rem', color: 'rgba(239, 241, 255, 0.8)' }}>
                                    {project.index} · {project.visualTheme.layoutTag}
                                  </span>
                                  <span
                                    className="font-display fw-semibold"
                                    style={{ fontSize: '0.875rem', color: project.visualTheme.accentHex }}
                                  >
                                    {project.metric}
                                  </span>
                                </div>
                              </>
                            ) : (
                              /* Architectural Live UI Preview for slots 05 & 06 */
                              <div className="p-4 p-md-5 w-100 h-100 d-flex flex-column justify-content-between position-relative">
                                <div
                                  aria-hidden="true"
                                  className="position-absolute top-0 end-0 pointer-events-none"
                                  style={{
                                    width: '260px',
                                    height: '260px',
                                    background: `radial-gradient(circle, ${project.visualTheme.accentHex}22 0%, transparent 68%)`,
                                  }}
                                />
                                <div className="d-flex align-items-center justify-content-between position-relative">
                                  <span
                                    className="font-mono-num"
                                    style={{ fontSize: '0.75rem', color: project.visualTheme.accentHex }}
                                  >
                                    {project.index} · {project.visualTheme.layoutTag}
                                  </span>
                                  <Layers size={18} style={{ color: project.visualTheme.accentHex }} />
                                </div>

                                <div className="my-4 position-relative">
                                  <p
                                    className="font-display fw-bold mb-2"
                                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', color: 'var(--nurtive-ink)' }}
                                  >
                                    {project.client}
                                  </p>
                                  <p className="mb-3" style={{ color: 'var(--nurtive-muted)', maxWidth: '28rem' }}>
                                    {project.headline}
                                  </p>
                                  <svg width="240" height="36" viewBox="0 0 240 36" fill="none" aria-hidden="true">
                                    <path
                                      d="M2 30 C 42 28, 68 14, 108 18 C 148 22, 182 6, 238 4"
                                      stroke={project.visualTheme.accentHex}
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                    />
                                    <circle cx="238" cy="4" r="3.5" fill={project.visualTheme.accentHex} />
                                  </svg>
                                </div>

                                <div className="row g-3 pt-3 position-relative" style={{ borderTop: '1px solid var(--nurtive-hair)' }}>
                                  {project.results.map((res) => (
                                    <div key={res.label} className="col-4">
                                      <p
                                        className="font-display fw-bold mb-0 tabular-nums"
                                        style={{ fontSize: '1.35rem', color: project.visualTheme.accentHex }}
                                      >
                                        {res.value}
                                      </p>
                                      <p className="mb-0" style={{ fontSize: '0.75rem', color: 'var(--nurtive-muted)' }}>
                                        {res.label}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right: Project Story & Key Results */}
                      <div className="col-12 col-lg-5 d-flex flex-column justify-content-between">
                        <div>
                          <div
                            className="d-flex align-items-center gap-2 mb-3"
                            style={{ fontSize: '0.8125rem', color: 'var(--nurtive-muted)' }}
                          >
                            <span style={{ color: project.visualTheme.accentHex, fontWeight: 600 }}>
                              {project.discipline}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.metric}</span>
                          </div>

                          <h3
                            className="font-display fw-bold mb-3"
                            style={{ fontSize: 'clamp(1.65rem, 2.4vw, 2.15rem)', lineHeight: 1.15 }}
                          >
                            {project.client}
                          </h3>

                          <p className="mb-4" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.68 }}>
                            {project.summary}
                          </p>

                          <div
                            className="row g-3 py-3 mb-4"
                            style={{
                              borderTop: '1px solid var(--nurtive-hair)',
                              borderBottom: '1px solid var(--nurtive-hair)',
                            }}
                          >
                            {project.results.map((r) => (
                              <div key={r.label} className="col-4">
                                <p
                                  className="font-display fw-bold mb-1 tabular-nums"
                                  style={{ fontSize: '1.25rem', color: project.visualTheme.accentHex }}
                                >
                                  {r.value}
                                </p>
                                <p className="mb-0" style={{ fontSize: '0.75rem', color: 'var(--nurtive-muted)' }}>
                                  {r.label}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-3">
                          <motion.button
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCase(project);
                            }}
                            className="btn-nurtive-lime"
                          >
                            View Case Study
                            <ArrowUpRight size={16} />
                          </motion.button>
                          <motion.button
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onStartSimilar(project.client);
                            }}
                            className="btn-nurtive-outline"
                          >
                            Start something similar
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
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
                  <strong style={{ color: 'var(--nurtive-ink)' }}>{activeProject.index}</strong>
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
                  {activeProject.client}
                </span>
              </div>

              <div className="d-flex align-items-center justify-content-center gap-2 w-full md:w-auto order-1 order-md-2">
                {PORTFOLIO_PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      aria-label={`Go to ${project.client} (${project.index})`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => handleSelectIndex(idx)}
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
                  aria-label="Previous project"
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
                  aria-label="Next project"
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

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 p-md-4"
            style={{
              zIndex: 1050,
              backgroundColor: 'rgba(3, 5, 39, 0.85)',
              backdropFilter: 'blur(10px)',
            }}
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
              className="nurtive-card w-100 p-4 p-md-5 overflow-auto"
              style={{ maxWidth: '760px', maxHeight: '90vh', backgroundColor: 'var(--nurtive-bg-soft)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex align-items-start justify-content-between gap-3 mb-4">
                <div>
                  <p className="mb-1" style={{ fontSize: '0.8125rem', color: selectedCase.visualTheme.accentHex }}>
                    {selectedCase.discipline} · {selectedCase.year} · {selectedCase.domain}
                  </p>
                  <h3 id="case-modal-title" className="font-display fw-bold mb-0 fs-2">
                    {selectedCase.client}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedCase(null)}
                  className="btn-nurtive-outline p-0"
                  style={{ width: '40px', height: '40px' }}
                >
                  <X size={18} />
                </button>
              </div>

              <p className="mb-4 fs-5" style={{ color: 'var(--nurtive-ink)', lineHeight: 1.5 }}>
                {selectedCase.headline}
              </p>

              <div className="row g-3 mb-4 p-3 rounded-4" style={{ backgroundColor: 'var(--nurtive-bg-card)', border: '1px solid var(--nurtive-hair)' }}>
                {selectedCase.results.map((r) => (
                  <div key={r.label} className="col-4">
                    <p
                      className="font-display fw-bold mb-1 tabular-nums fs-3"
                      style={{ color: selectedCase.visualTheme.accentHex }}
                    >
                      {r.value}
                    </p>
                    <p className="mb-0" style={{ fontSize: '0.8rem', color: 'var(--nurtive-muted)' }}>
                      {r.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="row g-4 mb-4">
                <div className="col-12 col-md-6">
                  <h4 className="font-display fw-semibold fs-6 mb-2" style={{ color: 'var(--nurtive-lime)' }}>
                    The Challenge
                  </h4>
                  <p className="mb-0" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.65 }}>
                    {selectedCase.challenge}
                  </p>
                </div>
                <div className="col-12 col-md-6">
                  <h4 className="font-display fw-semibold fs-6 mb-2" style={{ color: 'var(--nurtive-violet)' }}>
                    Nurtive Approach
                  </h4>
                  <p className="mb-0" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.65 }}>
                    {selectedCase.approach}
                  </p>
                </div>
              </div>

              <div className="pt-3 mb-4" style={{ borderTop: '1px solid var(--nurtive-hair)' }}>
                <p className="mb-2" style={{ fontSize: '0.8125rem', color: 'var(--nurtive-muted)' }}>
                  Deliverables: {selectedCase.deliverables.join(' · ')}
                </p>
              </div>

              <div className="d-flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedCase.client;
                    setSelectedCase(null);
                    onStartSimilar(name);
                  }}
                  className="btn-nurtive-lime"
                >
                  Request a similar scope
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="btn-nurtive-outline"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
