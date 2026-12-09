import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CLIENT_LOGOS } from '../data/nurtiveData';
import { AnimatedCounter, EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollY } = useScroll();
  const auraY = useTransform(scrollY, [0, 500], [0, -35]);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <section
        id="top"
        className="position-relative overflow-hidden"
        style={{
          paddingTop: 'clamp(7.5rem, 13vw, 10.5rem)',
          paddingBottom: 'clamp(4.5rem, 8vw, 6.5rem)',
        }}
      >
        {/* Subtle ambient violet/lime aura with scroll parallax */}
        <motion.div
          aria-hidden="true"
          className="position-absolute pointer-events-none"
          style={{
            top: '-16%',
            right: '-6%',
            width: '620px',
            height: '620px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(162, 150, 248, 0.18) 0%, rgba(200, 232, 123, 0.06) 45%, transparent 70%)',
            filter: 'blur(48px)',
            y: auraY,
          }}
        />

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-8">
              <h1
                className="font-display fw-bold mb-0"
                style={{
                  fontSize: 'clamp(2.65rem, 6vw, 4.75rem)',
                  lineHeight: 0.98,
                  letterSpacing: '-0.028em',
                  color: 'var(--nurtive-ink)',
                  textWrap: 'balance',
                }}
              >
                <motion.span
                  className="d-block"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.04, ease: EASE_OUT_EXPO }}
                >
                  We build brands
                </motion.span>
                <motion.span
                  className="d-block"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
                >
                  that outgrow
                </motion.span>
                <motion.span
                  className="d-block"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
                >
                  their <span className="nurtive-lime-gradient">category.</span>
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.28, ease: EASE_OUT_EXPO }}
                className="mt-4 mb-0"
                style={{
                  maxWidth: '37rem',
                  fontSize: 'clamp(1.05rem, 1.3vw, 1.18rem)',
                  lineHeight: 1.65,
                  color: 'var(--nurtive-muted)',
                }}
              >
                Nurtive is a brand growth partner for ambitious companies. We work across marketing,
                branding and website — the three levers that actually move growth — from first idea
                to final launch.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.36, ease: EASE_OUT_EXPO }}
                className="d-flex flex-wrap align-items-center gap-3 mt-4 pt-2"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate('contact')}
                  className="btn-nurtive-lime"
                >
                  Start a project
                  <ArrowRight size={16} />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate('work')}
                  className="btn-nurtive-outline"
                >
                  See our work
                </motion.button>
              </motion.div>
            </div>

            {/* Architectural Orbital Geometry on Desktop (Balances 1440px Frame without Competing) */}
            <div className="col-lg-4 d-none d-lg-flex justify-content-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="position-relative d-flex align-items-center justify-content-center"
                style={{ width: '340px', height: '340px' }}
                aria-hidden="true"
              >
                <div
                  className="position-absolute rounded-circle"
                  style={{
                    width: '280px',
                    height: '280px',
                    background:
                      'radial-gradient(circle, rgba(200, 232, 123, 0.14) 0%, rgba(162, 150, 248, 0.1) 48%, transparent 72%)',
                    filter: 'blur(24px)',
                  }}
                />
                <svg width="320" height="320" viewBox="0 0 320 320" fill="none">
                  <circle
                    cx="160"
                    cy="160"
                    r="138"
                    stroke="rgba(200, 232, 123, 0.16)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <ellipse
                    cx="160"
                    cy="160"
                    rx="118"
                    ry="62"
                    stroke="rgba(200, 232, 123, 0.36)"
                    strokeWidth="1.25"
                    transform="rotate(24 160 160)"
                  />
                  <ellipse
                    cx="160"
                    cy="160"
                    rx="118"
                    ry="62"
                    stroke="rgba(162, 150, 248, 0.38)"
                    strokeWidth="1.25"
                    transform="rotate(-24 160 160)"
                  />
                  <ellipse
                    cx="160"
                    cy="160"
                    rx="112"
                    ry="58"
                    stroke="rgba(210, 204, 255, 0.24)"
                    strokeWidth="1.1"
                    transform="rotate(86 160 160)"
                  />
                  <circle cx="160" cy="160" r="32" fill="rgba(9, 13, 69, 0.92)" stroke="rgba(200, 232, 123, 0.42)" strokeWidth="1.2" />
                  <circle cx="160" cy="160" r="8" fill="#c8e87b" />
                  <circle cx="268" cy="108" r="6" fill="#a296f8" />
                  <circle cx="66" cy="212" r="5" fill="#d2ccff" />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* 3-Column Metrics Strip preserved from Nurtive Hero + Scroll Cue */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE_OUT_EXPO }}
            className="row align-items-end justify-content-between mt-5 pt-4"
            style={{ borderTop: '1px solid var(--nurtive-hair)', marginTop: '4rem' }}
          >
            <div className="col-12 col-lg-9">
              <div className="row g-4">
                <div className="col-12 col-sm-4">
                  <p
                    className="font-display fw-bold mb-1 tabular-nums"
                    style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.1, color: '#c8e87b' }}
                  >
                    <AnimatedCounter target={3.4} decimals={1} suffix="×" />
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                    Average ROAS across live clients
                  </p>
                </div>

                <div className="col-12 col-sm-4">
                  <p
                    className="font-display fw-bold mb-1 tabular-nums"
                    style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.1, color: '#a296f8' }}
                  >
                    <AnimatedCounter target={120} suffix="+" />
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                    Brands nurtured since 2019
                  </p>
                </div>

                <div className="col-12 col-sm-4">
                  <p
                    className="font-display fw-bold mb-1 tabular-nums"
                    style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.1, color: 'var(--nurtive-ink)' }}
                  >
                    <AnimatedCounter target={18} suffix=" days" />
                  </p>
                  <p className="mb-0" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                    Average time to first launch
                  </p>
                </div>
              </div>
            </div>

            <div className="col-auto d-none d-lg-flex">
              <motion.button
                type="button"
                onClick={() => onNavigate('work')}
                animate={{ y: hasScrolled ? 6 : [0, 4, 0] }}
                transition={{
                  y: hasScrolled
                    ? { duration: 0.25 }
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="border-0 bg-transparent d-inline-flex align-items-center gap-2 px-0 py-1"
                style={{
                  color: 'var(--nurtive-muted)',
                  fontSize: '0.8125rem',
                  opacity: hasScrolled ? 0 : 0.85,
                  transition: 'opacity 250ms ease',
                  pointerEvents: hasScrolled ? 'none' : 'auto',
                  cursor: 'pointer',
                }}
              >
                <span>Scroll</span>
                <ArrowDown size={14} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Logo Marquee Strip */}
      <section
        aria-label="Partner brands"
        className="nurtive-marquee-wrap overflow-hidden py-4"
        style={{
          backgroundColor: 'rgba(6, 9, 54, 0.8)',
          borderTop: '1px solid var(--nurtive-hair)',
          borderBottom: '1px solid var(--nurtive-hair)',
        }}
      >
        <div className="nurtive-marquee-track">
          {[0, 1, 2].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx > 0}
              className="d-flex align-items-center gap-5 pe-5 font-display fw-medium"
              style={{ fontSize: '1.25rem', color: 'rgba(239, 241, 255, 0.46)' }}
            >
              {CLIENT_LOGOS.map((brand) => (
                <span key={`${copyIdx}-${brand}`} className="whitespace-nowrap px-3">
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
