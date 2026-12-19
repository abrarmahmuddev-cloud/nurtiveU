import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { NurtiveLogoMark } from './Navbar';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type FlyDirection = 'up' | 'down' | 'left' | 'right';

function getFlyOffset(direction: FlyDirection, distance: number) {
  switch (direction) {
    case 'left':
      return { x: -distance, y: 0 };
    case 'right':
      return { x: distance, y: 0 };
    case 'down':
      return { x: 0, y: -distance };
    case 'up':
    default:
      return { x: 0, y: distance };
  }
}

interface RevealProps {
  children: React.ReactNode;
  direction?: FlyDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  distance = 52,
  delay = 0,
  duration = 0.65,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset = getFlyOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: 0.97 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerGroup: React.FC<StaggerProps> = ({
  children,
  className = '',
  staggerDelay = 0.08,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: FlyDirection;
  distance?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  direction = 'up',
  distance = 48,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset = getFlyOffset(direction, distance);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: offset.x, y: offset.y, scale: 0.97 },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.62, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  thousands?: boolean;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  thousands = false,
  duration = 900,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReduced, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {thousands ? Math.round(displayValue).toLocaleString('en-US') : displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const IntroCurtain: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('nurtive-intro-seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || prefersReduced) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem('nurtive-intro-seen', '1');
      } catch {
        // ignore storage restrictions
      }
      setVisible(false);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.36, ease: EASE_OUT_EXPO } }}
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center pointer-events-none"
          style={{
            zIndex: 1100,
            backgroundColor: 'var(--nurtive-bg)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="d-flex align-items-center justify-content-center"
          >
            <NurtiveLogoMark variant="curtain" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const BackToTopButton: React.FC<{ onTop: () => void }> = ({ onTop }) => {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      setShow(window.scrollY > (hero?.offsetHeight || window.innerHeight));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          onClick={onTop}
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="back-to-top position-fixed d-inline-flex align-items-center justify-content-center rounded-circle"
          style={{
            bottom: '1.5rem',
            right: '1.5rem',
            width: '44px',
            height: '44px',
            zIndex: 45,
            backgroundColor: 'rgba(11, 14, 59, 0.9)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,.12)',
            color: 'var(--nurtive-lime)',
            boxShadow: '0 8px 24px rgba(3, 5, 39, 0.55)',
            cursor: 'pointer',
          }}
        >
          <svg className="back-to-top__progress" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" pathLength="1" style={{ strokeDashoffset: 1 - progress }} /></svg>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
