import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { ProjectContactSection } from './ProjectContactSection';
import { CinematicFooter } from './CinematicFooter';

interface ContactFooterSectionProps {
  preselectedScope: string;
  scheduleSignal?: number;
  onNavigate: (sectionId: string) => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  preselectedScope,
  scheduleSignal = 0,
  onNavigate,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) return;
    setNewsletterJoined(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <ProjectContactSection preselectedScope={preselectedScope} scheduleSignal={scheduleSignal} />

      <CinematicFooter
        onNavigate={onNavigate}
        newsletterEmail={newsletterEmail}
        newsletterJoined={newsletterJoined}
        onNewsletterEmail={setNewsletterEmail}
        onNewsletterSubmit={handleNewsletter}
        onLegal={setLegalModal}
      />

      {/* Legal Notice Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ zIndex: 1050, backgroundColor: 'rgba(3, 5, 39, 0.85)', backdropFilter: 'blur(8px)' }}
            onClick={() => setLegalModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="nurtive-card p-4 p-md-5 w-100"
              style={{ maxWidth: '560px', backgroundColor: 'var(--nurtive-bg-soft)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h3 id="legal-modal-title" className="font-display fw-bold fs-4 mb-0">
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setLegalModal(null)}
                  className="btn-nurtive-outline p-0"
                  style={{ width: '36px', height: '36px' }}
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mb-0" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.7 }}>
                {legalModal === 'privacy'
                  ? 'Nurtive collects contact information solely to respond to project inquiries and send requested editorial updates. We never sell or share client data with third parties. Reach nurtivebd@gmail.com to update or remove your records.'
                  : 'All client retainers and fixed launch sprints are governed by mutual written scope agreements. Upon final payment, full intellectual property rights for deliverables, brand assets, and custom source code transfer to the client.'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
