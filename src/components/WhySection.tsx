import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

type Card = { index: string; title: string; text: string; icon: 'scan' | 'compass' | 'links' | 'sliders' };
type Tab = { id: string; label: string; cards?: Card[] };
const MOTION_LEVEL = 'rich' as 'rich' | 'calm';

const WHY_CONTENT = {
  eyebrow: 'Why Nurtive?', heading: ['More than an agency.', 'A strategic partner for your brand.'],
  paragraph: "We don't start with a service package. We start by understanding your business — then build a strategy around what it actually needs.",
  steps: ['Understand', 'Strategize', 'Execute'],
  tabs: [
    { id: 'difference', label: 'Difference', cards: [
      { index: '01', title: 'Diagnose before execution.', text: "Understand what's working, what's not, and what needs to change.", icon: 'scan' },
      { index: '02', title: 'Strategy before creativity.', text: 'Every creative decision supports a clear business objective.', icon: 'compass' },
      { index: '03', title: 'Everything works together.', text: 'One direction for branding, content, marketing and digital presence.', icon: 'links' },
      { index: '04', title: 'Your business, your solution.', text: 'Customized scope, recommendations and pricing. No fixed packages.', icon: 'sliders' },
    ] }, { id: 'brand-audit', label: 'Brand audit' }, { id: 'pillars', label: 'Pillars' }, { id: 'outcomes', label: 'Outcomes' },
  ] satisfies Tab[],
  promise: ["We won't recommend a service just because we can sell it.", "We'll recommend it because we believe your business needs it."],
} as const;

const POPULATED_TABS = WHY_CONTENT.tabs.filter(tab => tab.cards?.length);
const TABS_ENABLED = POPULATED_TABS.length > 1;
const ease = [.2, .8, .2, 1] as const;
const iconDraw = { hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1, transition: { duration: .7, ease } } };

function WhyIcon({ type }: { type: Card['icon'] }) {
  if (type === 'scan') return <svg viewBox="0 0 40 40" aria-hidden="true"><motion.path variants={iconDraw} className="icon-brackets" d="M14 6H6v8M26 6h8v8M14 34H6v-8M26 34h8v-8"/><motion.circle variants={iconDraw} cx="18" cy="18" r="7"/><motion.path variants={iconDraw} d="m23 23 7 7"/></svg>;
  if (type === 'compass') return <svg viewBox="0 0 40 40" aria-hidden="true"><motion.circle variants={iconDraw} cx="20" cy="20" r="14"/><motion.path variants={iconDraw} className="icon-needle" d="m25 14-3 8-8 4 3-9 8-3Z"/></svg>;
  if (type === 'links') return <svg viewBox="0 0 40 40" aria-hidden="true"><motion.rect variants={iconDraw} className="icon-node-a" x="5" y="8" width="15" height="15" rx="4"/><motion.rect variants={iconDraw} className="icon-node-b" x="20" y="17" width="15" height="15" rx="4"/><motion.path variants={iconDraw} className="icon-connector" d="M17 20h7"/></svg>;
  return <svg viewBox="0 0 40 40" aria-hidden="true"><motion.path variants={iconDraw} d="M6 11h28M6 20h28M6 29h28"/><motion.circle variants={iconDraw} className="icon-knob-a" cx="14" cy="11" r="3"/><motion.circle variants={iconDraw} className="icon-knob-b" cx="27" cy="20" r="3"/><motion.circle variants={iconDraw} className="icon-knob-c" cx="18" cy="29" r="3"/></svg>;
}

function PromiseWord({ word, index, total, progress, reduced }: { word: string; index: number; total: number; progress: MotionValue<number>; reduced: boolean }) {
  const start = index / total * .82, end = Math.min(1, start + .18);
  const color = useTransform(progress, [start, end], ['rgba(180,182,224,.45)', '#f4f4ff']);
  return <motion.span style={{ color: reduced ? '#f4f4ff' : color }}>{word}{index < total - 1 ? ' ' : ''}</motion.span>;
}

export const WhySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null), promiseRef = useRef<HTMLDivElement>(null), cardsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]), tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduced = Boolean(useReducedMotion()), rich = MOTION_LEVEL === 'rich', responsiveText = reduced || !rich;
  const [activeTab, setActiveTab] = useState(0), [step, setStep] = useState(reduced ? 2 : 0), [lineFull, setLineFull] = useState(reduced);
  const [active, setActive] = useState(false), [connectorPath, setConnectorPath] = useState('');
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start .75', 'end .45'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const { scrollYProgress: promiseProgress } = useScroll({ target: promiseRef, offset: ['start .9', 'start .55'] });
  const blobOneY = useTransform(scrollYProgress, [0, 1], rich && !reduced ? [-20, 20] : [0, 0]);
  const blobTwoY = useTransform(scrollYProgress, [0, 1], rich && !reduced ? [20, -20] : [0, 0]);
  const copyYRaw = useTransform(scrollYProgress, [0, 1], rich && !reduced ? [0, -24] : [0, 0]);
  const copyY = useSpring(copyYRaw, { stiffness: 120, damping: 24 });
  const promiseDoneOpacity = useTransform(promiseProgress, [.86, 1], [0, 1]);
  const promiseUnderline = useTransform(promiseProgress, [.9, 1], ['0% 2px', '100% 2px']);
  const words = WHY_CONTENT.promise[0].split(' ');

  useMotionValueEvent(progress, 'change', value => { if (!reduced) { setStep(value >= .72 ? 2 : value >= .35 ? 1 : 0); setLineFull(value >= .96); } });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;
    let visible = false;
    const sync = () => setActive(visible && document.visibilityState === 'visible');
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin: '100px' });
    observer.observe(section); document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, [reduced]);

  useEffect(() => {
    const root = cardsRef.current;
    if (!root) return;
    let timer = 0;
    const measure = () => {
      const rootBox = root.getBoundingClientRect(), boxes = cardRefs.current.map(node => node?.getBoundingClientRect()).filter(Boolean) as DOMRect[];
      if (boxes.length !== 4 || rootBox.width < 1) return setConnectorPath('');
      const points = boxes.map(box => ({ x: box.left - rootBox.left + box.width / 2, y: box.top - rootBox.top + box.height / 2 }));
      const gapY = (points[1].y + points[2].y) / 2;
      setConnectorPath(`M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[1].x} ${gapY} L ${points[2].x} ${gapY} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y}`);
    };
    const observer = new ResizeObserver(() => { clearTimeout(timer); timer = window.setTimeout(measure, 100); });
    observer.observe(root); measure();
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [activeTab]);

  const selectTab = (index: number) => { setActiveTab(index); tabRefs.current[index]?.focus(); };
  const keyTabs = (event: React.KeyboardEvent, index: number) => { const last = POPULATED_TABS.length - 1; if (event.key === 'ArrowRight') selectTab(index === last ? 0 : index + 1); else if (event.key === 'ArrowLeft') selectTab(index === 0 ? last : index - 1); else if (event.key === 'Home') selectTab(0); else if (event.key === 'End') selectTab(last); else return; event.preventDefault(); };
  const cards = POPULATED_TABS[activeTab]?.cards ?? [];
  const live = active && !reduced;

  return <motion.section ref={sectionRef} id="why-nurtive" className={`why-section why-motion--${MOTION_LEVEL}${live ? ' is-live' : ''}${lineFull ? ' is-line-full' : ''}`} initial={reduced ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: .2 }}>
    <motion.span className="why-ambient why-ambient--lavender" style={{ y: blobOneY }} aria-hidden="true"><i/></motion.span><motion.span className="why-ambient why-ambient--lime" style={{ y: blobTwoY }} aria-hidden="true"><i/></motion.span>
    <div className="container why-container"><div className="why-layout">
      <motion.div className="why-copy" style={{ y: copyY }}><motion.p className="why-eyebrow" variants={{ hidden: {}, shown: {} }}><motion.i variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: .5, ease } } }}/>{WHY_CONTENT.eyebrow}</motion.p>
        <h2>{WHY_CONTENT.heading.map((line, index) => <span className="why-heading-mask" key={line}><motion.span className={index ? 'why-heading-accent' : ''} variants={{ hidden: { y: '110%' }, shown: { y: 0, transition: { duration: .8, delay: .12 + index * .12, ease } } }}>{line}</motion.span></span>)}</h2>
        <motion.p className="why-lede" variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { duration: .65, delay: .42, ease } } }}>{WHY_CONTENT.paragraph}<span className="visually-hidden"> Understand, then strategize, then execute.</span></motion.p>
        <motion.div className="why-stepper" aria-hidden="true" variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: .5, delay: .56 } } }}><span className="why-stepper__track"><motion.i style={{ scaleX: reduced ? 1 : progress }}/><b className="why-stepper__pulse"/></span>{WHY_CONTENT.steps.map((label, index) => <div className={index <= step ? 'is-lit' : ''} style={{ '--step-delay': `${index * .4}s` } as React.CSSProperties} key={label}><i/><span>{label}</span></div>)}</motion.div>
      </motion.div>
      <div className="why-panels">{TABS_ENABLED && <motion.div className="why-tabs" role="tablist" aria-label="Why Nurtive topics" variants={{ hidden: { opacity: 0, y: 8 }, shown: { opacity: 1, y: 0, transition: { duration: .5, delay: .62 } } }}>{POPULATED_TABS.map((tab, index) => <button ref={node => { tabRefs.current[index] = node; }} type="button" role="tab" id={`why-tab-${tab.id}`} aria-controls={`why-panel-${tab.id}`} aria-selected={activeTab === index} tabIndex={activeTab === index ? 0 : -1} onClick={() => setActiveTab(index)} onKeyDown={event => keyTabs(event, index)} key={tab.id}>{tab.label}</button>)}<motion.i className="why-tabs__indicator" style={{ width: `${100 / POPULATED_TABS.length}%` }} animate={{ x: `${activeTab * 100}%`, scaleX: [1, 1.08, 1] }} transition={{ duration: .3, ease }}/></motion.div>}
        <div className="why-panel" role={TABS_ENABLED ? 'tabpanel' : undefined} id={TABS_ENABLED ? `why-panel-${POPULATED_TABS[activeTab].id}` : undefined} aria-labelledby={TABS_ENABLED ? `why-tab-${POPULATED_TABS[activeTab].id}` : undefined}><AnimatePresence mode="wait"><motion.div ref={cardsRef} className="why-cards" key={activeTab} initial={TABS_ENABLED && rich && !reduced ? { opacity: 0, rotateX: -8 } : false} animate={{ opacity: 1, rotateX: 0 }} exit={{ opacity: 0, transition: { duration: .15 } }} transition={{ duration: reduced || !rich ? .15 : .45, ease }}>
          {connectorPath && <svg className="why-connectors" aria-hidden="true"><motion.path d={connectorPath} initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: .9, delay: 1.12, ease }}/></svg>}{connectorPath && rich && <i className="why-connector-pulse" style={{ offsetPath: `path('${connectorPath}')` }}/>} 
          {cards.map((card, index) => <motion.article ref={node => { cardRefs.current[index] = node; }} className={`why-card why-card--${card.icon}`} data-why-card data-tilt data-tilt-max="4" style={{ '--card-phase': `${index * -1.35}s`, '--pulse-delay': `${index * 1.75}s`, '--icon-delay': `${index * 2}s` } as React.CSSProperties} key={card.index} variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, shown: { clipPath: 'inset(0% 0 0 0)', transition: { duration: .8, delay: .66 + index * .09, ease } } }}><i className="why-card__warm"/><div className="why-card__top"><motion.span className="why-card__icon" variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: .78 + index * .09 } } }}><WhyIcon type={card.icon}/></motion.span><motion.span className="why-card__index" variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: .84 + index * .09 } } }}><i>{card.index}</i><b>{card.index}</b></motion.span></div><h3>{card.title}</h3><p>{card.text}</p></motion.article>)}
        </motion.div></AnimatePresence></div>
      </div></div>
      <motion.div ref={promiseRef} className="why-promise" variants={{ hidden: {}, shown: {} }}><motion.i className="why-promise__line" variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: .7, delay: 1.18, ease } } }}/><motion.div variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: 1.35 } } }}><span className="why-promise__label"><b>“</b>Our Promise</span><p>{words.map((word, index) => <PromiseWord word={word} index={index} total={words.length} progress={promiseProgress} reduced={responsiveText} key={`${word}-${index}`}/>)} <motion.strong style={{ opacity: responsiveText ? 1 : promiseDoneOpacity, backgroundSize: responsiveText ? '100% 2px' : promiseUnderline }}>{WHY_CONTENT.promise[1]}</motion.strong></p></motion.div></motion.div>
    </div>
  </motion.section>;
};
