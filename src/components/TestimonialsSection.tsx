import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TESTIMONIALS } from '../data/nurtiveData';
import { Reveal } from './MotionPrimitives';

const AUTOPLAY_MS = 9000;
const SPRING = { type: 'spring' as const, stiffness: 185, damping: 27, mass: .82 };

export const TestimonialsSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const panelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = Boolean(useReducedMotion());
  const total = TESTIMONIALS.length;

  const select = (index: number, focus = false) => {
    const next = (index + total) % total;
    setActive(next);
    if (focus) panelRefs.current[next]?.focus();
  };

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setTimeout(() => setActive(value => (value + 1) % total), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, reduced, total]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = active + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = active - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = total - 1;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  return <section id="testimonials" className="testimonials-section">
    <span className="testimonials-glow testimonials-glow--lime" aria-hidden="true" />
    <span className="testimonials-glow testimonials-glow--violet" aria-hidden="true" />
    <div className="container testimonials-container">
      <Reveal direction="left" distance={48}>
        <header className="testimonials-header">
          <p className="nurtive-kicker nurtive-kicker-violet">Client Stories</p>
          <h2>Clear communication. <em>Measurable outcomes.</em></h2>
          <p>Every engagement ties creative craft directly to revenue, retention, or brand recall.</p>
        </header>
      </Reveal>

      <Reveal direction="up" distance={44} delay={.08}>
        <div className="testimonials-shell" role="region" aria-roledescription="carousel" aria-label="Client testimonials" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false); }} onKeyDown={onKeyDown}>
          <div className="testimonial-accordion">
            {TESTIMONIALS.map((item, index) => {
              const isActive = index === active;
              const initials = item.author.split(' ').map(part => part[0]).join('');
              return <motion.article key={item.id} layout className={`testimonial-panel${isActive ? ' is-active' : ''}`} transition={reduced ? { duration: 0 } : SPRING} style={{ '--panel-index': index } as React.CSSProperties}>
                <button ref={node => { panelRefs.current[index] = node; }} type="button" className="testimonial-panel__trigger" data-cursor="go" aria-expanded={isActive} aria-controls={`testimonial-content-${item.id}`} aria-label={`${item.company}: ${isActive ? 'current testimonial' : 'show testimonial'}`} tabIndex={isActive ? 0 : -1} onClick={() => select(index)}>
                  <span className="testimonial-panel__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="testimonial-panel__collapsed-company">{item.company}</span>
                  <span className="testimonial-panel__collapsed-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </button>

                <AnimatePresence initial={false} mode="popLayout">
                  {isActive && <motion.div id={`testimonial-content-${item.id}`} className="testimonial-panel__content" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .28, delay: reduced ? 0 : .18 }}>
                    <motion.div className="testimonial-quote-mark" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .12 }}><Quote aria-hidden="true" /></motion.div>
                    <motion.blockquote initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .18 }}>&ldquo;{item.quote}&rdquo;</motion.blockquote>
                    <motion.div className="testimonial-person" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .27 }}>
                      <span className="testimonial-avatar" aria-hidden="true">{initials}</span>
                      <span><strong>{item.author}</strong><small>{item.role} · {item.company}</small></span>
                    </motion.div>
                    <motion.div className="testimonial-outcome" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .36 }}><small>Verified outcome</small><strong>{item.outcome}</strong></motion.div>
                  </motion.div>}
                </AnimatePresence>
              </motion.article>;
            })}
          </div>

          <div className="testimonials-controls">
            <span className="testimonials-count"><strong>{String(active + 1).padStart(2, '0')}</strong> / {String(total).padStart(2, '0')}</span>
            <div className="testimonials-progress" aria-label="Choose a testimonial">{TESTIMONIALS.map((item, index) => <button key={item.id} type="button" aria-label={`Show ${item.company} testimonial`} aria-current={index === active ? 'true' : undefined} onClick={() => select(index)}><span>{index === active && <motion.i key={`${active}-${paused}`} initial={{ scaleX: 0 }} animate={{ scaleX: paused || reduced ? 0 : 1 }} transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }} />}</span></button>)}</div>
            <div className="testimonials-arrows"><button type="button" onClick={() => select(active - 1)} aria-label="Previous testimonial"><ArrowLeft /></button><button type="button" onClick={() => select(active + 1)} aria-label="Next testimonial"><ArrowRight /></button></div>
          </div>
          <p className="visually-hidden" aria-live="polite">Testimonial {active + 1} of {total}: {TESTIMONIALS[active].company}</p>
        </div>
      </Reveal>
    </div>
  </section>;
};
