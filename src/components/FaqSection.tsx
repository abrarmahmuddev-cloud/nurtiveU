import React, { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/nurtiveData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface FaqSectionProps {
  onNavigateContact: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onNavigateContact }) => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="position-relative overflow-hidden"
      style={{ padding: 'clamp(4.5rem, 8vw, 7rem) 0' }}
    >
      <div className="container">
        <div className="row g-5 align-items-start">
          {/* Left Sticky Support Box */}
          <div className="col-12 col-lg-4">
            <Reveal direction="left" distance={64}>
              <div style={{ position: 'sticky', top: '6rem' }}>
                <p className="nurtive-kicker mb-2">FAQ</p>
                <h2
                  className="font-display fw-bold mb-3"
                  style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', lineHeight: 1.08, textWrap: 'balance' }}
                >
                  Questions, answered.
                </h2>
                <p className="mb-4" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.65 }}>
                  Everything you need to know about working with Nurtive, timelines, ownership, and monthly retainers.
                </p>

                <div className="nurtive-card p-4" style={{ backgroundColor: 'var(--nurtive-bg-soft)' }}>
                  <p className="font-display fw-semibold fs-5 mb-2">Still have a question?</p>
                  <p className="mb-4" style={{ fontSize: '0.9rem', color: 'var(--nurtive-muted)' }}>
                    Talk directly with our founding strategy and creative team — no pressure, no scripted sales deck.
                  </p>
                  <div className="d-flex flex-column gap-2.5">
                    <motion.a
                      href="#contact"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateContact();
                      }}
                      className="btn-nurtive-lime w-100"
                    >
                      Contact Us
                      <ArrowRight size={15} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Animated Accordion */}
          <div className="col-12 col-lg-8">
            <Reveal direction="right" distance={64} delay={0.08}>
              <div
                className="rounded-4 overflow-hidden"
                style={{
                  borderTop: '1px solid var(--nurtive-hair)',
                  borderBottom: '1px solid var(--nurtive-hair)',
                }}
              >
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      style={{
                        borderBottom:
                          idx < FAQ_ITEMS.length - 1 ? '1px solid var(--nurtive-hair)' : 'none',
                      }}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="w-100 border-0 bg-transparent text-start py-4 px-1 d-flex align-items-center justify-content-between gap-4"
                        style={{ color: 'var(--nurtive-ink)', cursor: 'pointer' }}
                      >
                        <span className="d-flex align-items-baseline gap-3">
                          <span
                            className="font-mono-num shrink-0"
                            style={{
                              fontSize: '0.8rem',
                              color: isOpen ? 'var(--nurtive-lime)' : 'var(--nurtive-muted)',
                            }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display fw-semibold fs-5">{item.question}</span>
                        </span>

                        <span
                          aria-hidden="true"
                          className="d-inline-flex align-items-center justify-content-center rounded-circle shrink-0"
                          style={{
                            width: '32px',
                            height: '32px',
                            border: '1px solid var(--nurtive-hair)',
                            color: 'var(--nurtive-lime)',
                            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        >
                          <Plus size={15} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${item.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="pb-4 ps-4 ms-2 pe-4" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.7 }}>
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
