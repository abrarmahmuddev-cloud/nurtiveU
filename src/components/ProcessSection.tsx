import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STAGES } from '../data/nurtiveData';
import { EASE_OUT_EXPO, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="position-relative overflow-hidden"
      style={{
        padding: 'clamp(4.5rem, 8vw, 7rem) 0',
        backgroundColor: 'var(--nurtive-bg-soft)',
        borderTop: '1px solid var(--nurtive-hair)',
        borderBottom: '1px solid var(--nurtive-hair)',
      }}
    >
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 col-lg-7">
            <Reveal direction="left" distance={60}>
              <p className="nurtive-kicker mb-2">How an engagement runs</p>
              <h2
                className="font-display fw-bold mb-3"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Four stages, always in this order.
              </h2>
              <p className="mb-0" style={{ color: 'var(--nurtive-muted)', maxWidth: '38rem', fontSize: '1.05rem' }}>
                Strategy before design before build is the only sequence that eliminates rework and ships on clear timelines.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Desktop Connecting Wire Rail */}
        <div className="position-relative">
          <div
            aria-hidden="true"
            className="d-none d-lg-block position-absolute start-0 end-0"
            style={{
              top: '2.1rem',
              height: '2px',
              backgroundColor: 'var(--nurtive-hair)',
              zIndex: 0,
            }}
          >
            <motion.div
              style={{
                height: '100%',
                backgroundColor: 'var(--nurtive-lime)',
                transformOrigin: 'left',
              }}
              animate={{ scaleX: (activeStep + 1) / PROCESS_STAGES.length }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            />
          </div>

          <StaggerGroup className="row g-4 position-relative" staggerDelay={0.1}>
            {PROCESS_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStep;
              const isReached = idx <= activeStep;
              return (
                <StaggerItem key={stage.step} direction="up" distance={60} className="col-12 col-md-6 col-lg-3 d-flex">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`nurtive-card w-100 text-start p-4 d-flex flex-column justify-content-between ${
                      isCurrent ? 'is-active' : ''
                    }`}
                    style={{ cursor: 'pointer', zIndex: 1 }}
                  >
                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <span
                          className="font-mono-num fw-medium px-2.5 py-1 rounded-2"
                          style={{
                            fontSize: '0.825rem',
                            backgroundColor: isReached ? 'rgba(200, 232, 123, 0.14)' : 'rgba(255,255,255,0.04)',
                            color: isReached ? 'var(--nurtive-lime)' : 'var(--nurtive-muted)',
                            border: isReached
                              ? '1px solid rgba(200, 232, 123, 0.35)'
                              : '1px solid var(--nurtive-hair)',
                            transition: 'all 200ms ease',
                          }}
                        >
                          {stage.step}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--nurtive-muted)' }}>
                          {stage.duration}
                        </span>
                      </div>

                      <h3 className="font-display fw-bold fs-4 mb-2" style={{ color: 'var(--nurtive-ink)' }}>
                        {stage.title}
                      </h3>
                      <p className="mb-4" style={{ fontSize: '0.925rem', color: 'var(--nurtive-muted)', lineHeight: 1.6 }}>
                        {stage.description}
                      </p>
                    </div>

                    <p
                      className="mb-0 pt-3"
                      style={{
                        borderTop: '1px solid var(--nurtive-hair)',
                        fontSize: '0.8rem',
                        color: isCurrent ? 'var(--nurtive-lime)' : 'var(--nurtive-muted)',
                        transition: 'color 180ms ease',
                      }}
                    >
                      Output · {stage.deliverable}
                    </p>
                  </motion.button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};
