import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Facebook, Instagram, type LucideIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { NurtiveLogoMark } from './Navbar';

type Props = { onNavigate:(id:string)=>void; newsletterEmail:string; newsletterJoined:boolean; onNewsletterEmail:(value:string)=>void; onNewsletterSubmit:(event:React.FormEvent)=>void; onLegal:(value:'privacy'|'terms')=>void };
const WORD = 'NURTIVE'.split('');
const EASE = [.16, 1, .3, 1] as const;
const reveal = { hidden:{ opacity:0, y:14 }, shown:(index=0)=>({ opacity:1, y:0, transition:{ duration:.55, delay:.05+index*.055, ease:EASE } }) };

export function CinematicFooter({ onNavigate, newsletterEmail, newsletterJoined, onNewsletterEmail, onNewsletterSubmit, onLegal }:Props) {
  const reduced = Boolean(useReducedMotion());
  const footerRef = useRef<HTMLElement>(null); const frame = useRef(0);
  const [entered, setEntered] = useState(true); const [wordHovered, setWordHovered] = useState(false); const [wavePhase, setWavePhase] = useState(0);
  const point = useCallback((event:React.PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType === 'touch' || frame.current) return;
    frame.current = requestAnimationFrame(() => { frame.current = 0; const node = footerRef.current; if (!node) return; const rect = node.getBoundingClientRect(); node.style.setProperty('--footer-x', `${event.clientX - rect.left}px`); node.style.setProperty('--footer-y', `${event.clientY - rect.top}px`); });
  }, [reduced]);
  useEffect(() => () => { cancelAnimationFrame(frame.current); }, []);
  const navigate = (event:React.MouseEvent, id:string) => { event.preventDefault(); onNavigate(id); };
  const triggerWave = (hovered:boolean) => { setWordHovered(hovered); setWavePhase(value => value + 1); };
  const group = (label:string, items:{label:string;href?:string;id?:string;action?:()=>void;icon?:LucideIcon}[], index:number) => <motion.div className="cinematic-footer__group" custom={index} variants={reveal}><p>{label}</p><ul>{items.map(item => <li key={item.label}>{item.action ? <button type="button" onClick={item.action}>{item.label}</button> : <a href={item.href ?? `#${item.id}`} target={item.href?.startsWith('http') ? '_blank' : undefined} rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined} onClick={item.id ? event => navigate(event, item.id!) : undefined}>{item.icon && <item.icon size={15} aria-hidden="true"/>}{item.label}</a>}</li>)}</ul></motion.div>;

  return <motion.footer id="footer" ref={footerRef} className="cinematic-footer" onPointerMove={point} onViewportEnter={() => setEntered(true)} initial={false} animate="shown">
    <div className="cinematic-footer__aurora" aria-hidden="true"><i/><i/><i/></div><div className="cinematic-footer__spotlight" aria-hidden="true"/>
    <div className="container cinematic-footer__inner">
      <div className="cinematic-footer__top"><div><motion.a variants={reveal} href="#top" aria-label="Nurtive home" onClick={event => navigate(event, 'top')}><NurtiveLogoMark variant="footer"/></motion.a><div className="cinematic-footer__headline" aria-label="Let's build what's next.">{["Let's build", "what's next."].map((line, row) => <span className="cinematic-footer__headline-line" key={line}>{line.split('').map((letter, index) => <span className="cinematic-footer__letter-mask" key={`${row}-${index}`}><motion.i initial={false} animate={{ y:entered || reduced ? 0 : '110%' }} transition={{ duration:.7, delay:row*.12+index*.022, ease:EASE }}>{letter === ' ' ? '\u00a0' : letter}</motion.i></span>)}</span>)}</div></div>
        <motion.button variants={reveal} type="button" data-magnetic data-cursor="go" className="cinematic-footer__cta magnetic" onClick={() => onNavigate('contact')}><span className="cinematic-footer__orbit" aria-hidden="true"><i/></span><span>Start a<br/>project</span><ArrowUpRight/></motion.button>
      </div>
      <motion.div className="cinematic-footer__columns" variants={{ hidden:{}, shown:{ transition:{ staggerChildren:.06 } } }}>{group('Contact', [{ label:'nurtivebd@gmail.com', href:'mailto:nurtivebd@gmail.com' }], 0)}{group('Navigate', [{label:'Portfolio',id:'work'},{label:'Services',id:'services'},{label:'Process',id:'process'},{label:'About',id:'about'}], 1)}{group('Services', [{label:'Marketing',id:'services'},{label:'Branding',id:'services'},{label:'Website',id:'services'}], 2)}{group('Social', [{label:'Facebook',href:'https://www.facebook.com/nurtivebd',icon:Facebook},{label:'Instagram',href:'https://www.instagram.com/nurtivebd',icon:Instagram}], 3)}{group('Legal', [{label:'Privacy policy',action:()=>onLegal('privacy')},{label:'Terms of service',action:()=>onLegal('terms')}], 4)}<motion.div className="cinematic-footer__newsletter" custom={5} variants={reveal}><p>Stay in the loop</p>{newsletterJoined ? <span>Subscribed — welcome in.</span> : <form onSubmit={onNewsletterSubmit}><input type="email" required aria-label="Newsletter email address" value={newsletterEmail} onChange={event => onNewsletterEmail(event.target.value)} placeholder="Email address"/><button type="submit">Join <ArrowUpRight/></button></form>}</motion.div></motion.div>
      <div className="cinematic-footer__word" aria-label="Nurtive" onMouseEnter={() => triggerWave(true)} onMouseLeave={() => triggerWave(false)}>{WORD.map((letter, index) => <motion.span key={`${letter}-${wavePhase}`} initial={false} animate={reduced || wavePhase === 0 ? { y:0 } : { y:wordHovered ? [0,-10,0] : [0,7,0] }} transition={{ duration:.62, delay:(wordHovered ? index : WORD.length-1-index)*.045, ease:EASE }}>{letter}</motion.span>)}</div>
      <div className="cinematic-footer__base"><span>© 2026 Nurtive. All rights reserved.</span><span>Brand growth partner</span></div>
    </div>
  </motion.footer>;
}
