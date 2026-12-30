import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export interface NavSectionItem { id: string; label: string }
const NAV_ITEMS: NavSectionItem[] = [{ id: 'work', label: 'Portfolio' }, { id: 'services', label: 'Services' }, { id: 'process', label: 'Process' }, { id: 'about', label: 'About' }];
interface NavbarProps { activeSection: string; onNavigate: (sectionId: string) => void }
const LOGO_DIMENSIONS = { nav: { width: 126, height: 42 }, footer: { width: 148, height: 66 }, curtain: { width: 260, height: 116 } };

export const NurtiveLogoMark: React.FC<{ variant?: keyof typeof LOGO_DIMENSIONS; className?: string }> = ({ variant = 'nav', className = '' }) => {
  const { width, height } = LOGO_DIMENSIONS[variant];
  return <span className={`nurtive-logo nurtive-logo--${variant} ${className}`} style={{ width, height }}><img src="/assets/aistudio/nurtive-logo-transparent.png" alt="Nurtive" draggable={false} /></span>;
};

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false), [hidden, setHidden] = useState(false), [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const lastY = useRef(0), capsuleRef = useRef<HTMLElement>(null), links = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    let frame = 0;
    const update = () => { const y = Math.max(0, scrollY); setScrolled(y > 30); setHidden(!mobileOpen && y > 180 && y > lastY.current + 3); const max = document.documentElement.scrollHeight - innerHeight; document.documentElement.style.setProperty('--scroll-progress', `${max > 0 ? y / max : 0}`); lastY.current = y; frame = 0; };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); addEventListener('scroll', onScroll, { passive: true }); return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, [mobileOpen]);
  useEffect(() => { document.body.classList.toggle('menu-open', mobileOpen); const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); }; addEventListener('keydown', key); return () => { document.body.classList.remove('menu-open'); removeEventListener('keydown', key); }; }, [mobileOpen]);
  useEffect(() => {
    let frame = 0;
    const measure = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => pointAt(activeSection)); };
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    measure();
    return () => { window.removeEventListener('resize', measure); cancelAnimationFrame(frame); };
  }, [activeSection]);

  const pointAt = (id?: string) => { const el = id ? links.current[id] : null, box = capsuleRef.current; if (!el || !box) return setIndicator(v => ({ ...v, opacity: 0 })); const a = el.getBoundingClientRect(), b = box.getBoundingClientRect(); setIndicator({ left: a.left - b.left, width: a.width, opacity: 1 }); };
  const navigate = (e: React.MouseEvent, id: string) => { e.preventDefault(); setMobileOpen(false); onNavigate(id); };
  return <>
    <header className={`nurtive-navbar ${scrolled ? 'is-scrolled' : ''} ${hidden && !mobileOpen ? 'is-hidden' : ''}`}>
      <div className="container nurtive-navbar__inner">
        <a href="#top" aria-label="Nurtive home" onClick={e => navigate(e, 'top')}><NurtiveLogoMark /></a>
        <nav ref={capsuleRef} aria-label="Primary" className="nav-capsule" onMouseLeave={() => pointAt()} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) pointAt(); }}>
          <span className="nav-indicator" style={{ width: indicator.width, transform: `translateX(${indicator.left}px)`, opacity: indicator.opacity }} />
          {NAV_ITEMS.map(item => <a key={item.id} ref={el => { links.current[item.id] = el; }} href={`#${item.id}`} className={activeSection === item.id ? 'is-active' : ''} onMouseEnter={() => pointAt(item.id)} onFocus={() => pointAt(item.id)} onClick={e => navigate(e, item.id)}>{item.label}</a>)}
        </nav>
        <div className="nav-actions"><a data-magnetic href="#contact" onClick={e => navigate(e, 'contact')} className="btn-nurtive-lime nav-cta magnetic">Start a project <span className="cta-arrow"><ArrowRight size={15}/></span></a><button className={`nav-burger ${mobileOpen ? 'is-open' : ''}`} type="button" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen(v => !v)}><span /><span /></button></div>
      </div><span className="nav-progress" aria-hidden="true" />
    </header>
    <AnimatePresence>{mobileOpen && <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation" className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><nav>{NAV_ITEMS.map((item, i) => <motion.a key={item.id} href={`#${item.id}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 + i * .08 }} onClick={e => navigate(e, item.id)}>{item.label}</motion.a>)}<motion.a href="#contact" className="mobile-menu__cta" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .44 }} onClick={e => navigate(e, 'contact')}>Start a project</motion.a></nav></motion.div>}</AnimatePresence>
  </>;
};
