import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, CheckCircle2, Clock, Globe2, Mail, Sparkles, Video, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NurtiveLogoMark } from './Navbar';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';
import { ProjectContactSection } from './ProjectContactSection';
import { CinematicFooter } from './CinematicFooter';

const BOOKING_LINK = 'https://calendar.app.google/WQ7NSLT2vyhMrBm27';
const BOOKING_EMBED_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1llT9gibVuYAYlH0y53sTTThFzi00EciybJqnBiHhFfvJj0svs-XOS571nfwnQgcvZZfxEH6-F?gv=true';
const BRAND_AUDIT_TEMPLATE = [
  "Hi Nurtive team, I'd like to book a Free Brand Audit.",
  '',
  'Contact & Brand Info:',
  '- Phone / WhatsApp:',
  '- Company / Brand Name:',
  '- Website or Social Link:',
  '- Biggest Brand or Growth Challenge:',
].join('\n');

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
  const [contactMode, setContactMode] = useState<'schedule' | 'message'>('schedule');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('Marketing + Branding + Website');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const schedulerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (scheduleSignal > 0) {
      setContactMode('schedule');
      setSchedulerOpen(true);
    }
  }, [scheduleSignal]);

  useEffect(() => {
    if (!preselectedScope) return;
    setContactMode('message');
    setDiscipline(preselectedScope);
    setSubmitted(false);
  }, [preselectedScope]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (details.trim().length < 10) {
      setFormError('Please share a brief note about your brand or project goals.');
      return;
    }

    setFormError('');
    setSubmitted(true);
    const subject = encodeURIComponent(`Project brief: ${discipline}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${trimmedEmail}\nScope: ${discipline}\n\n${details.trim()}`);
    window.location.href = `mailto:nurtivebd@gmail.com?subject=${subject}&body=${body}`;
  };

  useEffect(() => {
    if (!schedulerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleModalKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSchedulerOpen(false);
      if (event.key !== 'Tab' || !schedulerRef.current) return;
      const controls = [...schedulerRef.current.querySelectorAll<HTMLElement>('button,a[href],iframe,[tabindex]:not([tabindex="-1"])')];
      if (!controls.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', handleModalKeys);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', handleModalKeys); };
  }, [schedulerOpen]);

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setDetails('');
    setSubmitted(false);
  };

  const handleBookBrandAudit = () => {
    setSubmitted(false);
    setFormError('');
    setDiscipline('Free Brand Audit');
    setDetails(BRAND_AUDIT_TEMPLATE);
    setContactMode('message');

    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      if (nameInput) {
        nameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        nameInput.focus({ preventScroll: true });
      }
    }, 280);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) return;
    setNewsletterJoined(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <ProjectContactSection preselectedScope={preselectedScope} scheduleSignal={scheduleSignal} />
      {false && (
      <section id="contact" className="booking-section">
        <span className="booking-ambient booking-ambient--lime" aria-hidden="true" />
        <span className="booking-ambient booking-ambient--violet" aria-hidden="true" />
        <div className="container booking-layout">
          <Reveal direction="left" distance={52}>
            <div className="booking-story">
              <p className="nurtive-kicker">Start a project</p>
              <h2>Letâ€™s build what your category <em>hasnâ€™t seen yet.</em></h2>
              <p className="booking-intro">Choose a focused consultation or send the details in your own time. Every conversation starts with senior strategyâ€”not a sales script.</p>

              <div className="booking-next">
                <p className="booking-label">What happens next</p>
                <ol>
                  {[['01', 'Choose your route', 'Book a call or share a written project brief.'], ['02', 'We review the signal', 'Baseem and the senior team assess the opportunity.'], ['03', 'Leave with clarity', 'Get next steps, scope direction, and a useful point of view.']].map(([number, title, copy], index) => <motion.li key={number} initial={reduced ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} transition={{ duration: .55, delay: index * .12, ease: EASE_OUT_EXPO }}><span>{number}</span><div><strong>{title}</strong><p>{copy}</p></div></motion.li>)}
                </ol>
              </div>

              <div className="booking-founder">
                <span className="booking-founder__mark">BM</span>
                <div><small>Your first conversation is with</small><strong>Baseem Mahmud</strong><span>Founder &amp; Brand Growth Strategist</span></div>
                <i><Sparkles /></i>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" distance={52} delay={.08}>
            <div className="booking-panel">
              <div className="booking-tabs" role="tablist" aria-label="Contact options">
                {([{ id: 'schedule', label: 'Book a Call', icon: Calendar }, { id: 'message', label: 'Send a Brief', icon: Mail }] as const).map(tab => { const Icon = tab.icon, selected = contactMode === tab.id; return <button key={tab.id} type="button" role="tab" aria-selected={selected} aria-controls={`booking-${tab.id}`} onClick={() => { setContactMode(tab.id); setSubmitted(false); }}><span>{selected && <motion.i layoutId="booking-tab" transition={{ type: 'spring', stiffness: 360, damping: 32 }} />}</span><b><Icon />{tab.label}</b></button>; })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {contactMode === 'schedule' ? <motion.div id="booking-schedule" role="tabpanel" key="schedule" className="booking-call" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : .3, ease: EASE_OUT_EXPO }}>
                  <div className="booking-call__heading"><span><Calendar /></span><div><small>Complimentary consultation</small><h3>30-minute growth call</h3></div></div>
                  <p>A focused conversation about where growth is stuck, what the brand needs next, and whether Nurtive is the right partner.</p>
                  <dl className="booking-facts"><div><dt><Clock />Duration</dt><dd>30 minutes</dd></div><div><dt><Video />Platform</dt><dd>Google Meet</dd></div><div><dt><Globe2 />Timezone</dt><dd>Shown by Google Calendar</dd></div></dl>
                  <button type="button" className="btn-nurtive-lime magnetic booking-primary" data-magnetic onClick={() => setSchedulerOpen(true)}><Calendar />View live availability<ArrowRight /></button>
                  <button type="button" className="booking-audit" onClick={handleBookBrandAudit}><Sparkles />Prefer an audit? Request a free brand audit <ArrowRight /></button>
                  <p className="booking-fallback">Having trouble? <a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer">Open Google Calendar directly <ArrowUpRight /></a></p>
                </motion.div> : submitted ? <motion.div id="booking-message" role="tabpanel" key="submitted" className="booking-submitted" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><CheckCircle2 /><h3>Your email draft is ready.</h3><p>We opened your email app with the brief addressed to Nurtive. The message is only sent after you review and send it there.</p><button type="button" className="btn-nurtive-outline" onClick={handleResetForm}>Prepare another brief</button></motion.div> : <motion.form id="booking-message" role="tabpanel" key="message" className="booking-form" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : .3 }} onSubmit={handleSubmit} noValidate>
                  <div className="booking-form__row"><label><span>Name</span><input id="contact-name" type="text" required value={name} onChange={event => setName(event.target.value)} placeholder="Your name" /></label><label><span>Work email</span><input type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="you@company.com" /></label></div>
                  <label><span>What do you need help with?</span><select value={discipline} onChange={event => setDiscipline(event.target.value)}><option>Marketing + Branding + Website</option><option>Free Brand Audit</option><option>Marketing</option><option>Branding</option><option>Website</option><option>Brand &amp; Web Care (Monthly Retainer)</option><option>Full Growth Partner (Monthly Retainer)</option><option>Brand &amp; Web Care (Launch Sprint)</option><option>Full Growth Partner (Launch Sprint)</option>{preselectedScope && !['Marketing + Branding + Website','Free Brand Audit','Marketing','Branding','Website','Brand & Web Care (Monthly Retainer)','Full Growth Partner (Monthly Retainer)','Brand & Web Care (Launch Sprint)','Full Growth Partner (Launch Sprint)'].includes(preselectedScope) && <option>{preselectedScope}</option>}</select></label>
                  <label><span>Project brief</span><textarea rows={discipline === 'Free Brand Audit' ? 7 : 4} required value={details} onChange={event => setDetails(event.target.value)} placeholder="Tell us about your brand, timeline, and growth goalsâ€¦" /></label>
                  {formError && <p className="booking-form__error" role="alert">{formError}</p>}
                  <button type="submit" className="btn-nurtive-lime magnetic booking-primary" data-magnetic>Prepare email brief <ArrowRight /></button><p className="booking-form__note">This opens your email app. Nothing is submitted automatically.</p>
                </motion.form>}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
      )}

      {false && (
      <section
        id="contact"
        className="position-relative overflow-hidden"
        style={{ padding: 'clamp(4.5rem, 8vw, 7rem) 0' }}
      >
        <div
          aria-hidden="true"
          className="nurtive-ambient-glow"
          style={{ backgroundColor: 'var(--nurtive-lime)' }}
        />
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row g-5 align-items-start">
            <div className="col-12 col-lg-5">
              <Reveal direction="left" distance={64}>
                <p className="nurtive-kicker mb-2">Start a project</p>
                <h2
                  className="font-display fw-bold mb-3"
                  style={{ fontSize: 'clamp(2.1rem, 4vw, 3.15rem)', lineHeight: 1.06, textWrap: 'balance' }}
                >
                  Ready to outgrow your category?
                </h2>
                <p className="mb-4" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.7, fontSize: '1.05rem' }}>
                  Book a discovery call directly on our Google Calendar or send over a brief. Baseem and our senior leads review every note and reply within one business day.
                </p>

                <div className="d-flex flex-wrap align-items-center gap-3 pt-3" style={{ borderTop: '1px solid var(--nurtive-hair)' }}>
                  <motion.a
                    href={BOOKING_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-nurtive-lime"
                  >
                    <Calendar size={16} />
                    Book an appointment
                    <ArrowUpRight size={15} />
                  </motion.a>

                  <motion.button
                    type="button"
                    onClick={handleBookBrandAudit}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-nurtive-outline"
                  >
                    <Mail size={16} />
                    Book a Free Brand Audit
                    <ArrowRight size={15} />
                  </motion.button>
                </div>
              </Reveal>
            </div>

            <div className="col-12 col-lg-7">
              <Reveal direction="right" distance={64} delay={0.08}>
                <div className="nurtive-card p-3 p-md-4 p-lg-5">
                  {/* Segmented Mode Switcher */}
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                    <div
                      role="tablist"
                      aria-label="Contact options"
                      className="d-inline-flex p-1 rounded-pill"
                      style={{
                        backgroundColor: 'var(--nurtive-bg-soft)',
                        border: '1px solid var(--nurtive-hair)',
                      }}
                    >
                      {(
                        [
                          { id: 'schedule', label: 'Book a call', icon: Calendar },
                          { id: 'message', label: 'Send a brief', icon: Mail },
                        ] as const
                      ).map((tab) => {
                        const isActive = contactMode === tab.id;
                        const Icon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setContactMode(tab.id)}
                            className="position-relative border-0 bg-transparent rounded-pill d-inline-flex align-items-center gap-2"
                            style={{
                              padding: '0.5rem 1.15rem',
                              fontSize: '0.875rem',
                              fontWeight: isActive ? 600 : 500,
                              color: isActive ? 'var(--nurtive-bg)' : 'var(--nurtive-muted)',
                              cursor: 'pointer',
                              transition: 'color 180ms ease',
                            }}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="contact-mode-pill"
                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                className="position-absolute top-0 start-0 end-0 bottom-0 rounded-pill"
                                style={{ backgroundColor: 'var(--nurtive-lime)', zIndex: 0 }}
                              />
                            )}
                            <span className="position-relative d-inline-flex align-items-center gap-1.5" style={{ zIndex: 1 }}>
                              <Icon size={14} />
                              {tab.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {contactMode === 'schedule' && (
                      <a
                        href={BOOKING_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ fontSize: '0.825rem', color: 'var(--nurtive-lime)', fontWeight: 500 }}
                      >
                        Open in new tab
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {contactMode === 'schedule' ? (
                      <motion.div
                        key="schedule"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="rounded-4 overflow-hidden"
                        style={{
                          border: '1px solid var(--nurtive-hair)',
                          backgroundColor: '#ffffff',
                        }}
                      >
                        <div
                          className="px-3 py-2.5 d-flex align-items-center justify-content-between"
                          style={{
                            backgroundColor: 'rgba(3, 5, 39, 0.94)',
                            borderBottom: '1px solid var(--nurtive-hair)',
                          }}
                        >
                          <span className="font-mono-num" style={{ fontSize: '0.75rem', color: 'var(--nurtive-muted)' }}>
                            Google Calendar Â· Appointment Schedule
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--nurtive-lime)' }}>
                            Live availability
                          </span>
                        </div>
                        <iframe
                          src={BOOKING_EMBED_URL}
                          title="Book an appointment with Nurtive on Google Calendar"
                          width="100%"
                          height={600}
                          style={{ border: 0, display: 'block', backgroundColor: '#ffffff' }}
                        />
                      </motion.div>
                    ) : submitted ? (
                      <motion.div
                        key="submitted"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="py-4 text-start"
                      >
                        <CheckCircle2 size={36} className="mb-3" style={{ color: 'var(--nurtive-lime)' }} />
                        <h3 className="font-display fw-bold fs-3 mb-2">
                          Thanks, {name} â€” your inquiry is in.
                        </h3>
                        <p className="mb-4" style={{ color: 'var(--nurtive-muted)', lineHeight: 1.65 }}>
                          We have logged your brief for <strong style={{ color: 'var(--nurtive-ink)' }}>{discipline}</strong> and will follow up at{' '}
                          <strong style={{ color: 'var(--nurtive-ink)' }}>{email}</strong> within one business day.
                        </p>
                        <motion.button
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleResetForm}
                          className="btn-nurtive-outline"
                        >
                          Send another inquiry
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onSubmit={handleSubmit}
                        noValidate
                      >
                        <div className="row g-3 mb-3">
                          <div className="col-12 col-sm-6">
                            <label htmlFor="contact-name" className="form-label mb-1.5" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                              Name
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Your name"
                              className="form-control nurtive-input"
                            />
                          </div>
                          <div className="col-12 col-sm-6">
                            <label htmlFor="contact-email" className="form-label mb-1.5" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                              Email
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="form-control nurtive-input"
                            />
                          </div>
                        </div>

                        <div className="mb-3">
                          <label htmlFor="contact-scope" className="form-label mb-1.5" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                            What do you need help with?
                          </label>
                          <select
                            id="contact-scope"
                            value={discipline}
                            onChange={(e) => setDiscipline(e.target.value)}
                            className="form-select nurtive-input"
                          >
                            <option value="Marketing + Branding + Website">Marketing + Branding + Website</option>
                            <option value="Free Brand Audit">Free Brand Audit</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Branding">Branding</option>
                            <option value="Website">Website</option>
                            <option value="Brand & Web Care (Monthly Retainer)">Brand &amp; Web Care (Monthly Retainer)</option>
                            <option value="Full Growth Partner (Monthly Retainer)">Full Growth Partner (Monthly Retainer)</option>
                            <option value="Brand & Web Care (Launch Sprint)">Brand &amp; Web Care (Launch Sprint)</option>
                            <option value="Full Growth Partner (Launch Sprint)">Full Growth Partner (Launch Sprint)</option>
                            {preselectedScope &&
                              ![
                                'Marketing + Branding + Website',
                                'Free Brand Audit',
                                'Marketing',
                                'Branding',
                                'Website',
                                'Brand & Web Care (Monthly Retainer)',
                                'Full Growth Partner (Monthly Retainer)',
                                'Brand & Web Care (Launch Sprint)',
                                'Full Growth Partner (Launch Sprint)',
                              ].includes(preselectedScope) && (
                                <option value={preselectedScope}>{preselectedScope}</option>
                              )}
                          </select>
                        </div>

                        <div className="mb-4">
                          <label htmlFor="contact-details" className="form-label mb-1.5" style={{ fontSize: '0.875rem', color: 'var(--nurtive-muted)' }}>
                            Project details
                          </label>
                          <textarea
                            id="contact-details"
                            rows={discipline === 'Free Brand Audit' ? 7 : 4}
                            required
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder="Share a little about your brand, timeline, and growth goals..."
                            className="form-control nurtive-input"
                          />
                        </div>

                        {formError && (
                          <p role="alert" className="mb-3" style={{ fontSize: '0.875rem', color: '#fca5a5' }}>
                            {formError}
                          </p>
                        )}

                        <motion.button
                          type="submit"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="btn-nurtive-lime"
                        >
                          Send message
                          <ArrowRight size={16} />
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      )}

      {false && <AnimatePresence>
        {schedulerOpen && <motion.div className="scheduler-modal" role="dialog" aria-modal="true" aria-labelledby="scheduler-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) setSchedulerOpen(false); }}>
          <motion.div ref={schedulerRef} className="scheduler-modal__panel" initial={reduced ? false : { opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: .985 }} transition={{ duration: reduced ? 0 : .35, ease: EASE_OUT_EXPO }}>
            <header><div><span>Live Google Calendar availability</span><h3 id="scheduler-title">Choose a time with Nurtive</h3></div><button type="button" aria-label="Close scheduler" autoFocus onClick={() => setSchedulerOpen(false)}><X /></button></header>
            <div className="scheduler-modal__embed"><iframe src={BOOKING_EMBED_URL} title="Book an appointment with Nurtive on Google Calendar" /></div>
            <footer><span>Times and availability are provided live by Google Calendar.</span><a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer">Open externally <ArrowUpRight /></a></footer>
          </motion.div>
        </motion.div>}
      </AnimatePresence>}

      <CinematicFooter onNavigate={onNavigate} newsletterEmail={newsletterEmail} newsletterJoined={newsletterJoined} onNewsletterEmail={setNewsletterEmail} onNewsletterSubmit={handleNewsletter} onLegal={setLegalModal} />
      {false && <>
      {/* Quiet Footer */}
      <footer style={{ borderTop: '1px solid var(--nurtive-hair)', paddingTop: '4rem', paddingBottom: '2.5rem' }}>
        <div className="container">
          <div className="row g-5 pb-5">
            <div className="col-12 col-md-4">
              <a
                href="#top"
                aria-label="Nurtive home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('top');
                }}
                className="d-inline-flex align-items-center text-decoration-none"
                style={{ color: 'var(--nurtive-ink)' }}
              >
                <NurtiveLogoMark variant="footer" />
              </a>
              <p className="mt-3 mb-0" style={{ color: 'var(--nurtive-muted)', fontSize: '0.9rem', maxWidth: '18rem', lineHeight: 1.6 }}>
                A brand growth partner for ambitious companies â€” marketing, branding and website, under one roof.
              </p>
            </div>

            <div className="col-6 col-md-2">
              <p className="mb-3" style={{ fontSize: '0.85rem', color: 'var(--nurtive-muted)' }}>
                Site
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0" style={{ fontSize: '0.925rem' }}>
                {[
                  { id: 'work', label: 'Portfolio' },
                  { id: 'services', label: 'Services' },
                  { id: 'about', label: 'About' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="text-decoration-none"
                      style={{ color: 'var(--nurtive-ink)' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-6 col-md-2">
              <p className="mb-3" style={{ fontSize: '0.85rem', color: 'var(--nurtive-muted)' }}>
                Legal
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0" style={{ fontSize: '0.925rem' }}>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="border-0 bg-transparent p-0 text-start"
                    style={{ color: 'var(--nurtive-ink)', fontSize: '0.925rem', cursor: 'pointer' }}
                  >
                    Privacy policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="border-0 bg-transparent p-0 text-start"
                    style={{ color: 'var(--nurtive-ink)', fontSize: '0.925rem', cursor: 'pointer' }}
                  >
                    Terms of service
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-12 col-md-4">
              <p className="mb-3" style={{ fontSize: '0.85rem', color: 'var(--nurtive-muted)' }}>
                Stay in the loop
              </p>
              {newsletterJoined ? (
                <p className="mb-0" style={{ color: 'var(--nurtive-lime)', fontSize: '0.925rem' }}>
                  Subscribed â€” welcome in.
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="d-flex gap-2">
                  <input
                    type="email"
                    required
                    aria-label="Newsletter email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="form-control nurtive-input rounded-pill py-2 px-3"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-nurtive-lime py-2 px-4"
                  >
                    Join
                  </motion.button>
                </form>
              )}
            </div>
          </div>

          <div
            className="pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
            style={{ borderTop: '1px solid var(--nurtive-hair)', fontSize: '0.85rem', color: 'var(--nurtive-muted)' }}
          >
            <p className="mb-0">Â© 2026 Nurtive. All rights reserved.</p>
            <p className="mb-0">Brand growth partner</p>
          </div>
        </div>
      </footer>
      </>}

      {/* Legal Notice Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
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
                <h3 className="font-display fw-bold fs-4 mb-0">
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
