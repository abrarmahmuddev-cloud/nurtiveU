import React, { useState } from 'react';
import { Code2, Compass, TrendingUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAPABILITY_TAGS, CapabilityTag, DisciplineKey, SERVICE_PILLARS } from '../data/nurtiveData';
import { EASE_OUT_EXPO, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

const PILLAR_ICONS: Record<DisciplineKey, React.ReactNode> = {
  marketing: <TrendingUp size={20} style={{ color: '#c8e87b' }} />,
  branding: <Compass size={20} style={{ color: '#a296f8' }} />,
  website: <Code2 size={20} style={{ color: '#d2ccff' }} />,
};

export const ServicesMap: React.FC = () => {
  const [lockedPillar, setLockedPillar] = useState<DisciplineKey | null>(null);
  const [hoveredPillar, setHoveredPillar] = useState<DisciplineKey | null>(null);
  const [selectedTag, setSelectedTag] = useState<CapabilityTag | null>(null);

  const activePillar = hoveredPillar ?? lockedPillar;

  const handlePillarClick = (pillar: DisciplineKey) => {
    setSelectedTag(null);
    setLockedPillar((prev) => (prev === pillar ? null : pillar));
  };

  const handleFilterClick = (filter: 'all' | DisciplineKey) => {
    setSelectedTag(null);
    setHoveredPillar(null);
    setLockedPillar(filter === 'all' ? null : filter);
  };

  const handleTagClick = (tag: CapabilityTag) => {
    setLockedPillar(null);
    setHoveredPillar(null);
    setSelectedTag((prev) => (prev?.id === tag.id ? null : tag));
  };

  const matchingCount = activePillar
    ? CAPABILITY_TAGS.filter((t) => t.pillars.includes(activePillar)).length
    : CAPABILITY_TAGS.length;

  const readoutText = selectedTag
    ? `${selectedTag.label} · Delivered by ${selectedTag.pillars
        .map((p) => SERVICE_PILLARS.find((s) => s.key === p)?.title)
        .join(' & ')}`
    : activePillar
    ? `${SERVICE_PILLARS.find((s) => s.key === activePillar)?.title} · ${matchingCount} capabilities`
    : 'Select a discipline or capability to inspect how they connect';

  return (
    <section
      id="services"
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
        style={{ backgroundColor: 'var(--nurtive-lime)' }}
      />
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-end justify-content-between g-4 mb-5">
          <div className="col-12 col-lg-7">
            <Reveal direction="left" distance={60}>
              <p className="nurtive-kicker mb-2">What we do</p>
              <h2
                className="font-display fw-bold mb-3"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Three disciplines. One growth system.
              </h2>
              <p className="mb-0" style={{ color: 'var(--nurtive-muted)', maxWidth: '38rem', fontSize: '1.05rem' }}>
                Most agencies specialise in one lane. We keep marketing, branding, and website under one roof so nothing gets lost in the handoff.
              </p>
            </Reveal>
          </div>

          {/* Interactive Discipline Filter Bar with sliding layoutId pill */}
          <div className="col-auto">
            <Reveal direction="right" distance={48} delay={0.08}>
              <div
                role="group"
                aria-label="Filter capabilities by discipline"
                className="d-inline-flex align-items-center gap-1 p-1 rounded-3"
                style={{ backgroundColor: 'var(--nurtive-bg-card)', border: '1px solid var(--nurtive-hair)' }}
              >
                {(['all', 'marketing', 'branding', 'website'] as const).map((tab) => {
                  const isSelected =
                    tab === 'all' ? !lockedPillar && !selectedTag : lockedPillar === tab;
                  const label =
                    tab === 'all' ? 'All' : tab.charAt(0).toUpperCase() + tab.slice(1);
                  return (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleFilterClick(tab)}
                      className="position-relative border-0 bg-transparent rounded-2 whitespace-nowrap shrink-0"
                      style={{
                        padding: '0.42rem 0.9rem',
                        fontSize: '0.825rem',
                        fontWeight: isSelected ? 600 : 500,
                        color: isSelected ? 'var(--nurtive-bg)' : 'var(--nurtive-muted)',
                        transition: 'color 160ms ease',
                        cursor: 'pointer',
                      }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="services-filter-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="position-absolute top-0 start-0 end-0 bottom-0 rounded-2"
                          style={{ backgroundColor: 'var(--nurtive-lime)', zIndex: 0 }}
                        />
                      )}
                      <span className="position-relative" style={{ zIndex: 1 }}>
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3 Service Pillar Cards Flying In */}
        <StaggerGroup className="row g-4 mb-5" staggerDelay={0.1}>
          {SERVICE_PILLARS.map((pillar, index) => {
            const isHighlighted =
              activePillar === pillar.key ||
              (selectedTag ? selectedTag.pillars.includes(pillar.key) : false);
            const isDimmed =
              (activePillar !== null && activePillar !== pillar.key) ||
              (selectedTag !== null && !selectedTag.pillars.includes(pillar.key));
            const flyDir = index === 0 ? 'left' : index === 2 ? 'right' : 'up';

            return (
              <StaggerItem key={pillar.key} direction={flyDir} distance={56} className="col-12 col-lg-4 d-flex">
                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  aria-pressed={lockedPillar === pillar.key}
                  onMouseEnter={() => setHoveredPillar(pillar.key)}
                  onMouseLeave={() => setHoveredPillar(null)}
                  onClick={() => handlePillarClick(pillar.key)}
                  className={`nurtive-card position-relative overflow-hidden w-100 text-start p-4 p-xl-5 d-flex flex-column justify-content-between ${
                    isHighlighted ? 'is-active' : ''
                  } ${isDimmed ? 'is-dimmed' : ''}`}
                  style={{
                    cursor: 'pointer',
                    background: isHighlighted
                      ? `radial-gradient(circle at 85% 15%, ${pillar.accentHex}18 0%, rgba(9, 13, 69, 0.96) 58%)`
                      : undefined,
                  }}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-4">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-3"
                        style={{
                          width: '44px',
                          height: '44px',
                          backgroundColor: `${pillar.accentHex}18`,
                          border: `1px solid ${pillar.accentHex}33`,
                        }}
                      >
                        {PILLAR_ICONS[pillar.key]}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: pillar.accentHex }}>
                        {pillar.subtitle}
                      </span>
                    </div>

                    <h3 className="font-display fw-bold fs-3 mb-2" style={{ color: 'var(--nurtive-ink)' }}>
                      {pillar.title}
                    </h3>
                    <p className="mb-4" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="list-unstyled mb-0 d-flex flex-column gap-2 pt-3" style={{ borderTop: '1px solid var(--nurtive-hair)' }}>
                    {pillar.bullets.map((b) => (
                      <li
                        key={b}
                        className="d-flex align-items-center gap-2"
                        style={{ fontSize: '0.875rem', color: 'rgba(239, 241, 255, 0.86)' }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: '5px',
                            height: '5px',
                            borderRadius: '50%',
                            backgroundColor: pillar.accentHex,
                            flexShrink: 0,
                          }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Interactive Capability Matrix */}
        <Reveal direction="up" distance={56} delay={0.12}>
          <div
            className="rounded-4 p-4 p-md-5"
            style={{
              backgroundColor: 'var(--nurtive-bg-card)',
              border: '1px solid var(--nurtive-hair)',
            }}
          >
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <h3 className="font-display fw-semibold fs-5 mb-0">Interactive Capability Index</h3>
              <p className="mb-0 font-mono-num" style={{ fontSize: '0.8125rem', color: 'var(--nurtive-lime)' }}>
                {readoutText}
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {CAPABILITY_TAGS.map((tag) => {
                const isMatch =
                  (activePillar !== null && tag.pillars.includes(activePillar)) ||
                  selectedTag?.id === tag.id;
                const isDim =
                  (activePillar !== null && !tag.pillars.includes(activePillar)) ||
                  (selectedTag !== null && selectedTag.id !== tag.id);

                return (
                  <motion.button
                    key={tag.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={selectedTag?.id === tag.id}
                    onClick={() => handleTagClick(tag)}
                    className="rounded-3 whitespace-nowrap shrink-0"
                    style={{
                      padding: '0.5rem 0.95rem',
                      fontSize: '0.875rem',
                      fontWeight: isMatch ? 600 : 500,
                      backgroundColor: isMatch ? 'rgba(200, 232, 123, 0.14)' : 'rgba(255, 255, 255, 0.03)',
                      border: isMatch
                        ? '1px solid var(--nurtive-lime)'
                        : '1px solid var(--nurtive-hair)',
                      color: isMatch ? 'var(--nurtive-lime)' : 'var(--nurtive-ink)',
                      opacity: isDim ? 0.38 : 1,
                      transition: 'background-color 180ms ease, border-color 180ms ease, color 180ms ease, opacity 180ms ease',
                      cursor: 'pointer',
                    }}
                  >
                    {tag.label}
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {selectedTag && (
                <motion.div
                  key={selectedTag.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="mt-4 pt-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
                  style={{ borderTop: '1px solid var(--nurtive-hair)' }}
                >
                  <p className="mb-0" style={{ color: 'var(--nurtive-muted)', maxWidth: '46rem' }}>
                    <strong style={{ color: 'var(--nurtive-ink)' }}>{selectedTag.label}:</strong>{' '}
                    {selectedTag.detail}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedTag(null)}
                    className="border-0 bg-transparent p-0"
                    style={{ color: 'var(--nurtive-lime)', fontSize: '0.85rem', cursor: 'pointer' }}
                  >
                    Reset filter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
