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
  const [expanded, setExpanded] = useState(false);
  const panelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = Boolean(useReducedMotion());
  const total = TESTIMONIALS.length;

  const select = (index: number, focus = false) => {
    const next = (index + total) % total;
    setActive(next);
    setExpanded(false);
    if (focus) panelRefs.current[next]?.focus();
  };

  useEffect(() => {
    if (import.meta.env.DEV) TESTIMONIALS.forEach(story => { if (!story.quote.trim() || !story.person.trim()) console.warn('Client story is missing a quote or person.', story); });
  }, []);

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
          <h2>Clear communication. <em>Real perspectives.</em></h2>
          <p>A look at what it is like to work with Nurtive, in our clients' own words.</p>
        </header>
      </Reveal>

      <Reveal direction="up" distance={44} delay={.08}>
        <div className="testimonials-shell" role="region" aria-roledescription="carousel" aria-label="Client testimonials" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false); }} onKeyDown={onKeyDown}>
          <div className="testimonial-accordion">
            {TESTIMONIALS.map((item, index) => {
              const isActive = index === active;
              const initials = item.person.split(' ').map(part => part.replace(/\.$/, '')[0]).join('');
              return <motion.article key={item.brand} layout className={`testimonial-panel${isActive ? ' is-active' : ''}${isActive && expanded ? ' is-expanded' : ''}`} transition={reduced ? { duration: 0 } : SPRING} style={{ '--panel-index': index } as React.CSSProperties}>
                <button ref={node => { panelRefs.current[index] = node; }} type="button" className="testimonial-panel__trigger" data-cursor="go" aria-expanded={isActive} aria-controls={isActive ? `testimonial-content-${index}` : undefined} aria-label={`${item.brand}: ${isActive ? 'current testimonial' : 'show testimonial'}`} tabIndex={isActive ? 0 : -1} onClick={() => select(index)}>
                  <span className="testimonial-panel__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="testimonial-panel__collapsed-company">{item.brand}</span>
                  <span className="testimonial-panel__collapsed-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </button>

                <AnimatePresence initial={false} mode="popLayout">
                  {isActive && <motion.div id={`testimonial-content-${index}`} className="testimonial-panel__content" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .28, delay: reduced ? 0 : .18 }}>
                    <motion.div className="testimonial-quote-mark" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .12 }}><Quote aria-hidden="true" /></motion.div>
                    <h3 className="testimonial-brand">{item.brand}</h3>
                    <motion.figure className={`testimonial-review${expanded ? ' is-expanded' : ''}`} layout="size" transition={reduced ? { duration: 0 } : SPRING}>
                      <motion.blockquote className={expanded ? 'is-open' : ''} initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .18 }}><span aria-hidden="true">&ldquo;</span>{item.quote}<span aria-hidden="true">&rdquo;</span></motion.blockquote>
                      <button className="testimonial-read-more" type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? "Show less" : "Read full review"}</button>
                      <figcaption className="testimonial-person"><span className="testimonial-avatar" aria-hidden="true">{initials}</span><span className="testimonial-person__details"><strong>{item.person}</strong><small>{item.brand}</small><span className="testimonial-engagement">{item.engagement}</span><span className="testimonial-services">{item.services.map(service => <span key={service}>{service}</span>)}</span></span></figcaption>
                    </motion.figure>
                  </motion.div>}
                </AnimatePresence>
              </motion.article>;
            })}
          </div>

          <div className="testimonials-controls">
            <span className="testimonials-count"><strong>{String(active + 1).padStart(2, '0')}</strong> / {String(total).padStart(2, '0')}</span>
            <div className="testimonials-progress" aria-label="Choose a testimonial">{TESTIMONIALS.map((item, index) => <button key={item.brand} type="button" aria-label={`Show ${item.brand} testimonial`} aria-current={index === active ? 'true' : undefined} onClick={() => select(index)}><span>{index === active && <motion.i key={`${active}-${paused}`} initial={{ scaleX: 0 }} animate={{ scaleX: paused || reduced ? 0 : 1 }} transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }} />}</span></button>)}</div>
            <div className="testimonials-arrows"><button type="button" onClick={() => select(active - 1)} aria-label="Previous testimonial"><ArrowLeft /></button><button type="button" onClick={() => select(active + 1)} aria-label="Next testimonial"><ArrowRight /></button></div>
          </div>
          <p className="visually-hidden" aria-live="polite">Testimonial {active + 1} of {total}: {TESTIMONIALS[active].brand}</p>
        </div>
      </Reveal>
    </div>
  </section>;
};
