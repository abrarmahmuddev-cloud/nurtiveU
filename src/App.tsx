import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { ServicesMap } from './components/ServicesMap';
import { WhySection } from './components/WhySection';
import { AboutTeamSection } from './components/AboutTeamSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ProjectPointerEngine } from './components/ProjectPointerEngine';
import {
  BackToTopButton,
  IntroCurtain,
} from './components/MotionPrimitives';

const TRACKED_SECTIONS = [
  'top',
  'work',
  'services',
  'why-nurtive',
  'about',
  'process',
  'testimonials',
  'faq',
  'contact',
];

const NAV_TRACKED_IDS = new Set(['work', 'services', 'process', 'about']);

function smoothScrollToY(targetY: number, duration = 680) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 4) return;

  const startTime = performance.now();
  const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    window.scrollTo({
      top: startY + distance * easeOutQuint(progress),
      behavior: 'instant' as ScrollBehavior,
    });
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [preselectedScope, setPreselectedScope] = useState<string>('');
  const [scheduleSignal, setScheduleSignal] = useState<number>(0);

  // Custom eased section-to-section SPA navigation
  const navigateTo = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      smoothScrollToY(0, 650);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      const navOffset = 76;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navOffset;
      smoothScrollToY(Math.max(0, targetTop), 720);
    }
  }, []);

  // Scroll-spy for sliding Navbar indicator
  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }

      const threshold = window.innerHeight * 0.35;
      let current = '';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id === 'why-nurtive' ? 'services' : NAV_TRACKED_IDS.has(id) ? id : current;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const handleStartSimilar = (clientName: string) => {
    setPreselectedScope(`Similar to ${clientName}`);
    navigateTo('contact');
  };

  const handleFaqToContact = () => {
    setScheduleSignal((prev) => prev + 1);
    navigateTo('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="position-relative min-vh-100">
        <ProjectPointerEngine />
        <IntroCurtain />
        <div className="nurtive-grain" aria-hidden="true" />
        <Navbar activeSection={activeSection} onNavigate={navigateTo} />

        <main className="position-relative" style={{ zIndex: 2 }}>
          <HeroSection onNavigate={navigateTo} />
          <PortfolioShowcase onStartSimilar={handleStartSimilar} />
          <ServicesMap />
          <WhySection />
          <ProcessSection />
          <AboutTeamSection />
          <TestimonialsSection />
          <FaqSection onNavigateContact={handleFaqToContact} />
          <ContactFooterSection
            preselectedScope={preselectedScope}
            scheduleSignal={scheduleSignal}
            onNavigate={navigateTo}
          />
        </main>

        <BackToTopButton onTop={() => navigateTo('top')} />
      </div>
    </MotionConfig>
  );
}
