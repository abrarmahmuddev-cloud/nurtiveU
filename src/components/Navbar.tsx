import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface NavSectionItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavSectionItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const LOGO_DIMENSIONS: Record<'nav' | 'footer' | 'curtain', { width: number; height: number }> = {
  nav: { width: 92, height: 52 },
  footer: { width: 124, height: 70 },
  curtain: { width: 240, height: 136 },
};

export const NurtiveLogoMark: React.FC<{
  variant?: 'nav' | 'footer' | 'curtain';
  className?: string;
}> = ({ variant = 'nav', className = '' }) => {
  const { width, height } = LOGO_DIMENSIONS[variant];
  return (
    <span
      className={`d-inline-block position-relative overflow-hidden shrink-0 ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <img
        src="/assets/aistudio/Nurtive_9fc7e4ff.png"
        alt="Nurtive"
        draggable={false}
        className="w-100 h-100 d-block"
        style={{
          objectFit: 'cover',
          objectPosition: '50% 51.6%',
          mixBlendMode: 'lighten',
        }}
      />
    </span>
  );
};

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const lastScrollY = useRef(0);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setScrolled(currentY > 16);

      if (!mobileOpen) {
        const delta = currentY - lastScrollY.current;
        if (currentY > 220 && delta > 10) {
          setNavHidden(true);
        } else if (delta < -8 || currentY < 120) {
          setNavHidden(false);
        }
      }
      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const updateIndicator = () => {
      const container = navContainerRef.current;
      const activeEl = linkRefs.current[activeSection];
      if (!container || !activeEl) {
        setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
        return;
      }
      const cRect = container.getBoundingClientRect();
      const aRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: aRect.left - cRect.left,
        width: aRect.width,
        opacity: 1,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`nurtive-navbar fixed top-0 left-0 right-0 z-50 ${scrolled ? 'is-scrolled' : ''} ${
          navHidden ? 'is-hidden' : ''
        }`}
      >
        <div className="container py-2.5">
          <div className="d-flex align-items-center justify-content-between gap-4">
            {/* Zone 1: Single-element Brand Wordmark */}
            <a
              href="#top"
              aria-label="Nurtive home"
              onClick={(e) => handleLinkClick(e, 'top')}
              className="d-inline-flex align-items-center text-decoration-none whitespace-nowrap shrink-0"
              style={{ color: 'var(--nurtive-ink)' }}
            >
              <NurtiveLogoMark variant="nav" />
            </a>

            {/* Zone 2: 5 concise single-line nav links with sliding active indicator */}
            <nav
              aria-label="Primary"
              className="d-none d-lg-flex align-items-center position-relative"
              ref={navContainerRef}
            >
              <span
                aria-hidden="true"
                className="position-absolute rounded-pill pointer-events-none"
                style={{
                  height: '100%',
                  top: 0,
                  left: 0,
                  width: `${indicatorStyle.width}px`,
                  transform: `translate3d(${indicatorStyle.left}px, 0, 0)`,
                  opacity: indicatorStyle.opacity,
                  backgroundColor: 'rgba(200, 232, 123, 0.12)',
                  border: '1px solid rgba(200, 232, 123, 0.25)',
                  transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1), width 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease',
                }}
              />
              <div className="d-flex align-items-center gap-2 position-relative">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      ref={(el) => {
                        linkRefs.current[item.id] = el;
                      }}
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className="text-decoration-none px-3 py-1.5 rounded-pill whitespace-nowrap shrink-0"
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? 'var(--nurtive-lime)' : 'var(--nurtive-muted)',
                        transition: 'color 180ms ease',
                      }}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </nav>

            {/* Zone 3: 1 primary action + mobile menu trigger */}
            <div className="d-flex align-items-center gap-2 shrink-0">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="btn-nurtive-lime d-none d-lg-inline-flex"
                style={{ padding: '0.56rem 1.25rem', fontSize: '0.875rem' }}
              >
                Start a project
              </a>

              <button
                type="button"
                className="d-lg-none d-inline-flex align-items-center justify-content-center rounded-3 border-0"
                style={{
                  width: '44px',
                  height: '44px',
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  color: 'var(--nurtive-ink)',
                }}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="d-lg-none position-fixed top-0 start-0 w-100 h-100 z-40 d-flex flex-column justify-content-center px-4"
            style={{
              backgroundColor: 'rgba(3, 5, 39, 0.97)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="d-flex flex-column gap-3 text-center"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="font-display text-decoration-none py-2 fs-2 fw-bold"
                  style={{
                    color: activeSection === item.id ? 'var(--nurtive-lime)' : 'var(--nurtive-ink)',
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="btn-nurtive-lime w-100"
                >
                  Start a project
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
