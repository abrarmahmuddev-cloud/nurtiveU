import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { motion, PanInfo, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '../data/nurtiveData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

export const TestimonialsSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [viewportWidth, setViewportWidth] = useState<number>(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[activeIdx];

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
    viewportWidth > 0 ? -Math.min(activeIdx * (slideWidth + gap), maxOffset) : 0;

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);
  const handleSelect = (idx: number) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, activeIdx, total]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsPaused(false);
    if (info.offset.x < -55 || info.velocity.x < -280) {
      setActiveIdx((prev) => Math.min(total - 1, prev + 1));
    } else if (info.offset.x > 55 || info.velocity.x > 280) {
      setActiveIdx((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      id="testimonials"
      onKeyDown={handleKeyDown}
      className="position-relative overflow-hidden"
      style={{
        padding: 'clamp(4.5rem, 8vw, 7rem) 0',
        backgroundColor: 'var(--nurtive-bg-soft)',
        borderTop: '1px solid var(--nurtive-hair)',
        borderBottom: '1px solid var(--nurtive-hair)',
      }}
    >
      <div
        aria-hidden="true"
        className="nurtive-ambient-glow"
        style={{ backgroundColor: 'var(--nurtive-violet)' }}
      />
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-end justify-content-between g-4 mb-4 mb-lg-5">
          <div className="col-12 col-lg-8">
            <Reveal direction="left" distance={60}>
              <p className="nurtive-kicker nurtive-kicker-violet mb-2">Client Stories</p>
              <h2
                className="font-display fw-bold mb-2"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Clear communication. Measurable outcomes.
              </h2>
              <p className="mb-0" style={{ color: 'var(--nurtive-muted)', fontSize: '1.05rem', maxWidth: '38rem' }}>
                Every engagement ties creative craft directly to revenue, retention, or brand recall.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal Peek Carousel */}
        <Reveal direction="up" distance={60} delay={0.1}>
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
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
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (!isActive) handleSelect(idx);
                    }}
                    className="nurtive-card p-4 p-md-5 overflow-hidden shrink-0 d-flex flex-column justify-content-center"
                    style={{
                      width: slideWidth > 0 ? `${slideWidth}px` : '100%',
                      opacity: isActive ? 1 : 0.45,
                      transform: isActive ? 'scale(1)' : 'scale(0.985)',
                      borderColor: isActive ? 'rgba(200, 232, 123, 0.24)' : 'var(--nurtive-hair)',
                      cursor: isActive ? 'inherit' : 'pointer',
                      transition: 'opacity 320ms ease, transform 320ms cubic-bezier(0.16, 1, 0.3, 1), border-color 320ms ease',
                    }}
                  >
                    <div className="row g-4 align-items-center">
                      <div className="col-12 col-lg-8">
                        <Quote size={28} className="mb-3" style={{ color: 'var(--nurtive-lime)' }} />
                        <p
                          className="font-display fw-medium mb-4"
                          style={{
                            fontSize: 'clamp(1.25rem, 2.2vw, 1.85rem)',
                            lineHeight: 1.38,
                            color: 'var(--nurtive-ink)',
                          }}
                        >
                          &ldquo;{item.quote}&rdquo;
                        </p>
                        <div className="d-flex flex-wrap align-items-center gap-3" style={{ fontSize: '0.925rem' }}>
                          <span
                            aria-hidden="true"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle font-display fw-bold shrink-0"
                            style={{
                              width: '38px',
                              height: '38px',
                              fontSize: '0.8rem',
                              background: 'linear-gradient(135deg, rgba(200,232,123,0.22), rgba(162,150,248,0.24))',
                              border: '1px solid var(--nurtive-hair-strong)',
                              color: 'var(--nurtive-lime)',
                            }}
                          >
                            {item.author
                              .split(' ')
                              .map((part) => part[0])
                              .join('')}
                          </span>
                          <div className="d-flex flex-wrap align-items-center gap-2">
                            <span className="fw-semibold" style={{ color: 'var(--nurtive-ink)' }}>
                              {item.author}
                            </span>
                            <span aria-hidden="true" style={{ color: 'var(--nurtive-muted)' }}>·</span>
                            <span style={{ color: 'var(--nurtive-muted)' }}>
                              {item.role}, {item.company}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-lg-4">
                        <div
                          className="rounded-4 p-4"
                          style={{
                            backgroundColor: 'var(--nurtive-bg-soft)',
                            border: '1px solid var(--nurtive-hair)',
                          }}
                        >
                          <p className="mb-1" style={{ fontSize: '0.8rem', color: 'var(--nurtive-muted)' }}>
                            Verified outcome
                          </p>
                          <p
                            className="font-display fw-bold mb-0 tabular-nums"
                            style={{ fontSize: '1.35rem', color: 'var(--nurtive-lime)' }}
                          >
                            {item.outcome}
                          </p>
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
                  <strong style={{ color: 'var(--nurtive-ink)' }}>{String(activeIdx + 1).padStart(2, '0')}</strong>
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
                  {current.company}
                </span>
              </div>

              <div className="d-flex align-items-center justify-content-center gap-2 w-full md:w-auto order-1 order-md-2">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Go to ${item.company} story`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => handleSelect(idx)}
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
                  aria-label="Previous testimonial"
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
                  aria-label="Next testimonial"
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

