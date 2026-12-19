import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { CLIENT_LOGOS } from '../data/nurtiveData';
import { AnimatedCounter, EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroSectionProps { onNavigate: (sectionId: string) => void }

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 },
  transition: { duration: .7, delay, ease: EASE_OUT_EXPO },
});

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const hero = useRef<HTMLElement>(null);
  const marquee = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: .35 });
  const copyY = useTransform(smoothProgress, [0, 1], [0, reducedMotion ? 0 : -48]);
  const stageY = useTransform(smoothProgress, [0, 1], [0, reducedMotion ? 0 : -24]);
  const contentOpacity = useTransform(smoothProgress, [0, .76, 1], [1, 1, reducedMotion ? 1 : .2]);
  const violetY = useTransform(smoothProgress, [0, 1], [0, reducedMotion ? 0 : 140]);
  const limeY = useTransform(smoothProgress, [0, 1], [0, reducedMotion ? 0 : -90]);

  useEffect(() => {
    const root = marquee.current;
    if (!root || reducedMotion) return;
    let rateFrame = 0, currentRate = 1, targetRate = 1;
    const easeRate = () => {
      currentRate += (targetRate - currentRate) * .08;
      root.getAnimations({ subtree: true }).forEach(animation => { animation.playbackRate = currentRate; });
      if (Math.abs(targetRate - currentRate) > .005) rateFrame = requestAnimationFrame(easeRate);
    };
    const setRate = (rate: number) => { targetRate = rate; cancelAnimationFrame(rateFrame); rateFrame = requestAnimationFrame(easeRate); };
    const enter = () => setRate(.34), leave = () => setRate(1);
    root.addEventListener('pointerenter', enter); root.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(rateFrame); root.removeEventListener('pointerenter', enter); root.removeEventListener('pointerleave', leave); };
  }, [reducedMotion]);

  const line = (copy: string, delay: number) => <span className="headline-mask"><motion.span
    initial={{ y: reducedMotion ? 0 : '110%' }} animate={{ y: 0 }}
    transition={{ duration: reducedMotion ? 0 : .9, delay: reducedMotion ? 0 : delay, ease: EASE_OUT_EXPO }}
    >{copy}</motion.span></span>;
  const firstLogoRow = CLIENT_LOGOS.slice(3, 6);
  const secondLogoRow = CLIENT_LOGOS.slice(0, 3);

  return <section id="top" ref={hero} className="hero-premium">
    <motion.div style={{ y: violetY }} className="hero-blob hero-blob--violet"/><motion.div style={{ y: limeY }} className="hero-blob hero-blob--lime"/><div className="hero-dot-grid" aria-hidden="true"/>
    <motion.div style={{ opacity: contentOpacity }} className="container hero-shell">
      <div className="hero-layout">
        <motion.div style={{ y: copyY }} className="hero-copy">
          <motion.div {...reveal(.42)} className="hero-badge"><i/>Now booking Q1 2027</motion.div>
          <h1>{line('We build brands', .05)}{line('that outgrow', .18)}<span className="headline-mask"><motion.span initial={{ y: reducedMotion ? 0 : '110%' }} animate={{ y: 0 }} transition={{ duration: reducedMotion ? 0 : .9, delay: reducedMotion ? 0 : .31, ease: EASE_OUT_EXPO }}>their <span className="hero-gradient">category.</span></motion.span></span></h1>
          <motion.p {...reveal(.52)} className="hero-lede">Nurtive is a brand growth partner for ambitious companies. We work across marketing, branding and website — the three levers that actually move growth — from first idea to final launch.</motion.p>
          <motion.div {...reveal(.62)} className="hero-actions"><button data-magnetic onClick={() => onNavigate('contact')} className="btn-nurtive-lime">Book a free call <span className="cta-arrow"><ArrowRight size={16}/></span></button><button onClick={() => onNavigate('work')} className="btn-nurtive-outline">See our work</button></motion.div>
        </motion.div>
        <motion.div style={{ y: stageY }} className="orbit-scroll-layer"><motion.div {...reveal(.45)} data-tilt data-tilt-max="6" className="orbit-stage" aria-label="Animated growth orbit illustration">
          <svg className="orbit-svg" viewBox="0 0 440 440" role="img"><circle className="orbit-outer" cx="220" cy="220" r="178"/><circle className="orbit-core" cx="220" cy="220" r="52"/><circle className="orbit-pulse" cx="220" cy="220" r="9"/><g className="orbit-spin orbit-spin--a"><ellipse className="orbit-lavender" cx="220" cy="220" rx="84" ry="174"/><circle className="electron electron--lavender" cx="220" cy="46" r="7"/></g><g className="orbit-spin orbit-spin--b" transform="rotate(-18 220 220)"><ellipse className="orbit-lime" cx="220" cy="220" rx="174" ry="76"/><circle className="electron electron--lime" cx="394" cy="220" r="6"/></g></svg>
          <div className="orbit-card orbit-card--traffic"><strong>+248%</strong><span>Organic traffic<br/>in 90 days</span></div><div className="orbit-card orbit-card--launch"><span>Launch ready</span><strong>Brand, site<br/>and campaign</strong></div>
        </motion.div></motion.div>
      </div>
      <motion.div {...reveal(.72)} className="hero-stats"><div><strong><AnimatedCounter target={3.4} decimals={1} suffix="x" duration={1800}/></strong><span>Average ROAS across live clients</span></div><div><strong><AnimatedCounter target={120} suffix="+" duration={1800}/></strong><span>Brands nurtured since 2019</span></div><div><strong><AnimatedCounter target={18} suffix=" days" duration={1800}/></strong><span>Average time to first launch</span></div><button onClick={() => onNavigate('work')}>Scroll <ArrowDown size={15}/></button></motion.div>
    </motion.div>
    <div className="container brand-strip-wrap"><motion.section ref={marquee} className="brand-strip" initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: reducedMotion ? 0 : .7, ease: EASE_OUT_EXPO }}>
      <p>Trusted by 120+ growing brands</p><div className="brand-strip__mask"><div className="brand-strip__rows"><div className="brand-strip__track brand-strip__track--left">{[...firstLogoRow, ...firstLogoRow].map((brand, i) => <span key={`left-${brand}-${i}`}>{brand}</span>)}</div><div className="brand-strip__track brand-strip__track--right">{[...secondLogoRow, ...secondLogoRow].map((brand, i) => <span key={`right-${brand}-${i}`}>{brand}</span>)}</div></div></div>
    </motion.section></div>
  </section>;
};
