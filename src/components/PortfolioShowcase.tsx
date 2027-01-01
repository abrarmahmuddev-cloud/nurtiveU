import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X, Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, Captions } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROJECTS, ProjectCase } from '../data/nurtiveData';
import { AnimatedCounter, EASE_OUT_EXPO } from './MotionPrimitives';

interface PortfolioShowcaseProps { onStartSimilar: (projectTitle: string) => void }
const AUTOPLAY_MS = 3000;
const TRANSITION_MS = 1000;
const WIPE_EASE = [0.76, 0, 0.24, 1] as const;
const CASE_TRANSITION = { OPEN_DURATION: .95, CLOSE_DURATION: .5, ENTRANCE_STYLE: 'tilt' as 'tilt' | 'diagonal', EASE: [0.76, 0, 0.24, 1] as const };
const VIDEO_BASE_URL = import.meta.env.VITE_VIDEO_BASE_URL ?? '';
const SHOW_EMPTY_LIVE_BUTTON = true;

const formatTime = (time: number) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`;

const CaseVideoPlayer = ({ project, poster, open }: { project: ProjectCase; poster: string; open: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null), hideTimer = useRef(0), settleTimer = useRef(0);
  const placeholder = !project.video;
  const video = project.video ?? { mp4: '/videos/work/placeholder.mp4' };
  const [ready, setReady] = useState(false), [playing, setPlaying] = useState(false), [ended, setEnded] = useState(false), [failed, setFailed] = useState(false), [muted, setMuted] = useState(true), [time, setTime] = useState(0), [duration, setDuration] = useState(0), [buffered, setBuffered] = useState(0), [showControls, setShowControls] = useState(true), [canPlay, setCanPlay] = useState(false), [loading, setLoading] = useState(false), [captions, setCaptions] = useState(false);
  const reduced = Boolean(useReducedMotion());
  const saveData = typeof navigator !== 'undefined' && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
  const autoplayAllowed = !reduced && !saveData;
  const togglePlay = useCallback(async () => { const el = videoRef.current; if (!el || failed) return; if (el.paused) { try { await el.play(); setEnded(false); } catch { setPlaying(false); } } else el.pause(); }, [failed]);
  useEffect(() => {
    if (!open) return;
    const el = videoRef.current; if (!el) return;
    setReady(false); setCanPlay(false); setFailed(false); setPlaying(false); setEnded(false); setTime(0); setShowControls(true);
    let cancelled = false;
    const loadingTimer = window.setTimeout(() => setLoading(true), 400);
    const start = () => { if (cancelled || !autoplayAllowed) return; void el.play().catch(() => { setPlaying(false); setShowControls(true); }); };
    settleTimer.current = window.setTimeout(() => { if (el.readyState >= 3) { setCanPlay(true); setReady(autoplayAllowed); setLoading(false); start(); } }, 0);
    const onCanPlay = () => { setCanPlay(true); setReady(autoplayAllowed); setLoading(false); start(); };
    const onTime = () => { setTime(el.currentTime); setDuration(Number.isFinite(el.duration) ? el.duration : 0); if (el.buffered.length) setBuffered(el.buffered.end(el.buffered.length - 1)); };
    const onPlay = () => { setPlaying(true); setEnded(false); setReady(true); };
    const onPause = () => setPlaying(false);
    const onEnd = () => { setPlaying(false); setEnded(true); setShowControls(true); };
    const onError = () => { setFailed(true); setReady(false); setPlaying(false); setLoading(false); };
    el.addEventListener('canplay', onCanPlay); el.addEventListener('timeupdate', onTime); el.addEventListener('durationchange', onTime); el.addEventListener('progress', onTime); el.addEventListener('play', onPlay); el.addEventListener('pause', onPause); el.addEventListener('ended', onEnd); el.addEventListener('error', onError);
    const visibility = () => { if (document.hidden && !el.paused) { el.dataset.wasPlaying = 'true'; el.pause(); } else if (!document.hidden && el.dataset.wasPlaying === 'true') { delete el.dataset.wasPlaying; void el.play().catch(() => undefined); } };
    document.addEventListener('visibilitychange', visibility);
    return () => { cancelled = true; window.clearTimeout(settleTimer.current); window.clearTimeout(loadingTimer); window.clearTimeout(hideTimer.current); document.removeEventListener('visibilitychange', visibility); el.removeEventListener('canplay', onCanPlay); el.removeEventListener('timeupdate', onTime); el.removeEventListener('durationchange', onTime); el.removeEventListener('progress', onTime); el.removeEventListener('play', onPlay); el.removeEventListener('pause', onPause); el.removeEventListener('ended', onEnd); el.removeEventListener('error', onError); el.pause(); el.currentTime = 0; el.removeAttribute('src'); el.load(); };
  }, [open, autoplayAllowed]);
  useEffect(() => { if (playing && showControls) { window.clearTimeout(hideTimer.current); hideTimer.current = window.setTimeout(() => setShowControls(false), 2500); } else { window.clearTimeout(hideTimer.current); setShowControls(true); } return () => window.clearTimeout(hideTimer.current); }, [playing, showControls]);
  const seek = (value: number) => { const el = videoRef.current; if (el) { el.currentTime = Math.max(0, Math.min(duration, value)); setTime(el.currentTime); } };
  const fullscreen = () => { const el = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null; const box = el?.parentElement; if (!el || !box) return; if (document.fullscreenElement) void document.exitFullscreen(); else if (box.requestFullscreen) void box.requestFullscreen(); else el.webkitEnterFullscreen?.(); };
  const keyControl = (event: React.KeyboardEvent<HTMLDivElement>) => { if (event.target instanceof HTMLInputElement || (event.target instanceof HTMLElement && event.target.getAttribute('role') === 'slider')) return; if (event.code === 'Space' || event.key.toLowerCase() === 'k') { event.preventDefault(); void togglePlay(); } else if (event.key.toLowerCase() === 'm') setMuted(value => !value); else if (event.key.toLowerCase() === 'f') fullscreen(); else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); seek(time + (event.key === 'ArrowLeft' ? -5 : 5)); } };
  const reveal = () => { setShowControls(true); if (playing) { window.clearTimeout(hideTimer.current); hideTimer.current = window.setTimeout(() => setShowControls(false), 2500); } };
  return <div className={`case-player ${ready && !reduced ? 'is-ready' : ''}`} tabIndex={0} onKeyDown={keyControl} onPointerMove={reveal} onFocusCapture={reveal} aria-label={`${project.client} video player`}>
    <video ref={videoRef} className="case-player__video" muted={muted} playsInline preload="metadata" poster={poster} controls={false} loop={false} controlsList="nodownload" disablePictureInPicture={false} onClick={() => void togglePlay()} data-cursor={playing ? 'Pause' : 'Play'} onVolumeChange={event => setMuted(event.currentTarget.muted)}>
      {video.webm && <source src={`${VIDEO_BASE_URL}${video.webm}`} type="video/webm"/>}<source src={`${VIDEO_BASE_URL}${video.mp4}`} type="video/mp4"/>{video.captions && <track kind="captions" src={`${VIDEO_BASE_URL}${video.captions}`} srcLang="en" label="English" default={captions}/>}
    </video>
    {(!autoplayAllowed || !playing) && !failed && <button className="case-player__big-play" aria-label={ended ? 'Replay video' : 'Play video'} onClick={() => { if (ended && videoRef.current) videoRef.current.currentTime = 0; void togglePlay(); }}>{ended ? <RotateCcw size={34}/> : <Play size={34} fill="currentColor"/>}</button>}
    {loading && !canPlay && !failed && <span className="case-player__spinner" aria-label="Loading video"/>}{failed && <div className="case-player__message">Video unavailable</div>}{import.meta.env.DEV && placeholder && <span className="case-player__badge">Placeholder video</span>}
    <div className={`case-player__controls ${showControls || !playing ? 'is-visible' : ''}`}>
      <button aria-label={playing ? 'Pause video' : 'Play video'} onClick={() => void togglePlay()}>{playing ? <Pause/> : <Play/>}</button><span>{formatTime(time)}</span>
      <div className="case-player__seek" role="slider" tabIndex={0} aria-label="Seek video" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={time} aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); seek(time + (event.key === 'ArrowLeft' ? -5 : 5)); } }} onClick={event => { const rect = event.currentTarget.getBoundingClientRect(); seek((event.clientX - rect.left) / rect.width * duration); }}><i style={{ width: `${duration ? buffered / duration * 100 : 0}%` }}/><b style={{ width: `${duration ? time / duration * 100 : 0}%` }}/></div>
      <span>{formatTime(duration)}</span><button aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={!muted} onClick={() => { setMuted(value => !value); if (videoRef.current) videoRef.current.muted = !videoRef.current.muted; }}>{muted ? <VolumeX/> : <Volume2/>}</button>{video.captions && <button aria-label="Captions" aria-pressed={captions} onClick={() => setCaptions(value => !value)}><Captions/></button>}<button aria-label="Fullscreen" onClick={fullscreen}><Maximize/></button>
    </div>
  </div>;
};

const ResultValue = ({ value, animate = true }: { value: string; animate?: boolean }) => {
  if (value === '✓' || !animate) return <>{value}</>;
  const stripped = value.replace(/[^0-9.]/g, '');
  const numeric = Number(stripped);
  if (!stripped || !Number.isFinite(numeric)) return <>{value}</>;
  const prefix = value.trim().startsWith('+') ? '+' : value.trim().startsWith('-') ? '-' : '';
  const suffix = value.includes('%') ? '%' : value.toLowerCase().includes('hrs') ? ' hrs' : value.toLowerCase().includes('days') ? ' days' : value.includes('×') || value.includes('x') ? 'x' : value.includes('s') ? 's' : '';
  return <AnimatedCounter target={numeric} decimals={value.includes('.') ? 1 : 0} prefix={prefix} suffix={suffix} thousands={value.includes(',')} duration={1200}/>;
};

const preloadImage = async (project: ProjectCase) => {
  if (!project.image) return;
  const image = new Image(); image.src = project.image;
  try { await image.decode(); } catch { /* The rendered fallback handles failures. */ }
};

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ onStartSimilar }) => {
  const reduced = Boolean(useReducedMotion()), total = PORTFOLIO_PROJECTS.length;
  const [activeIndex, setActiveIndex] = useState(0), [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1), [transitioning, setTransitioning] = useState(false);
  const [selectedCase, setSelectedCase] = useState<ProjectCase | null>(null), [modalPhase, setModalPhase] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [hovered, setHovered] = useState(false), [focused, setFocused] = useState(false), [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false), [tabVisible, setTabVisible] = useState(!document.hidden), [manualLive, setManualLive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null), modalRef = useRef<HTMLDivElement>(null), browserRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null), queuedRef = useRef<{ index: number; direction: 1 | -1 } | null>(null);
  const progressBarRefs = useRef<Array<HTMLElement | null>>([]);
  const pendingSimilarRef = useRef<string | null>(null);
  const openedAtRef = useRef(0), backdropPressRef = useRef(false);
  const swipeRef = useRef({ id: -1, startY: 0 });
  const transitionTimerRef = useRef(0), autoplayFrameRef = useRef(0), elapsedRef = useRef(0), lastTickRef = useRef(0);
  const dragRef = useRef({ id: -1, startX: 0, lastX: 0, lastTime: 0, velocity: 0, moved: false });
  const activeProject = PORTFOLIO_PROJECTS[activeIndex];
  const paused = reduced || hovered || focused || dragging || selectedCase !== null || !tabVisible || !visible || transitioning;
  const navigateRef = useRef<(index: number, direction: 1 | -1, manual?: boolean) => void>(() => undefined);
  const canShareLayout = modalPhase === 'closed' && !transitioning && previousIndex === null;
  const layoutTransition = reduced ? { duration: .2 } : { type: 'spring' as const, duration: modalPhase === 'closing' ? CASE_TRANSITION.CLOSE_DURATION : CASE_TRANSITION.OPEN_DURATION, bounce: 0 };

  const syncProgressBars = useCallback((currentIdx: number, ratio: number) => {
    progressBarRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      bar.style.transform = `scaleX(${idx === currentIdx ? ratio : idx < currentIdx ? 1 : 0})`;
    });
  }, []);

  const finishTransition = useCallback(() => {
    setPreviousIndex(null); setTransitioning(false); elapsedRef.current = 0;
    const queued = queuedRef.current; queuedRef.current = null;
    if (queued) window.setTimeout(() => navigateRef.current(queued.index, queued.direction, true), 0);
  }, []);

  const navigate = useCallback(async (nextIndex: number, nextDirection: 1 | -1, manual = true) => {
    const normalized = (nextIndex + total) % total;
    if (normalized === activeIndex) return;
    if (transitioning) { queuedRef.current = { index: normalized, direction: nextDirection }; return; }
    await preloadImage(PORTFOLIO_PROJECTS[normalized]);
    if (manual) setManualLive(true);
    setDirection(nextDirection); setPreviousIndex(activeIndex); setActiveIndex(normalized); setTransitioning(true);
    window.clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(finishTransition, reduced ? 250 : TRANSITION_MS);
  }, [activeIndex, finishTransition, reduced, total, transitioning]);

  useEffect(() => { navigateRef.current = navigate; }, [navigate]);
  useEffect(() => () => { window.clearTimeout(transitionTimerRef.current); cancelAnimationFrame(autoplayFrameRef.current); }, []);
  useEffect(() => { preloadImage(PORTFOLIO_PROJECTS[(activeIndex + 1) % total]); }, [activeIndex, total]);
  useEffect(() => { const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 }); if (sectionRef.current) observer.observe(sectionRef.current); return () => observer.disconnect(); }, []);
  useEffect(() => { const update = () => setTabVisible(!document.hidden); document.addEventListener('visibilitychange', update); return () => document.removeEventListener('visibilitychange', update); }, []);
  useEffect(() => {
    cancelAnimationFrame(autoplayFrameRef.current); lastTickRef.current = performance.now();
    syncProgressBars(activeIndex, elapsedRef.current / AUTOPLAY_MS);
    if (paused) return;
    const tick = (now: number) => {
      elapsedRef.current = Math.min(AUTOPLAY_MS, elapsedRef.current + now - lastTickRef.current); lastTickRef.current = now;
      syncProgressBars(activeIndex, elapsedRef.current / AUTOPLAY_MS);
      if (elapsedRef.current >= AUTOPLAY_MS) { elapsedRef.current = 0; navigateRef.current(activeIndex + 1, 1, false); return; }
      autoplayFrameRef.current = requestAnimationFrame(tick);
    };
    autoplayFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(autoplayFrameRef.current);
  }, [activeIndex, paused, syncProgressBars]);

  const closeCase = useCallback(() => { setModalPhase(phase => phase === 'closed' || phase === 'closing' ? phase : 'closing'); }, []);

  useEffect(() => {
    if (!selectedCase) return;
    const scrollY = window.scrollY, root = document.getElementById('root');
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const oldBody = { overflow: document.body.style.overflow, position: document.body.style.position, top: document.body.style.top, width: document.body.style.width, paddingRight: document.body.style.paddingRight };
    document.body.style.overflow = 'hidden'; document.body.style.position = 'fixed'; document.body.style.top = `-${scrollY}px`; document.body.style.width = '100%';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    root?.setAttribute('inert', '');
    const focusables = () => Array.from(modalRef.current?.querySelectorAll<HTMLElement>('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') ?? []).filter(item => !item.hasAttribute('disabled'));
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { if (document.fullscreenElement || (document.querySelector('.case-player video') as (HTMLVideoElement & { webkitDisplayingFullscreen?: boolean }) | null)?.webkitDisplayingFullscreen) return; event.preventDefault(); closeCase(); return; }
      if (event.key !== 'Tab') return;
      const items = focusables(); if (!items.length) { event.preventDefault(); modalRef.current?.focus(); return; }
      const first = items[0], last = items.at(-1)!;
      if (event.shiftKey && (document.activeElement === first || document.activeElement === modalRef.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', keydown);
    requestAnimationFrame(() => modalRef.current?.focus());
    return () => {
      document.removeEventListener('keydown', keydown); root?.removeAttribute('inert');
      document.body.style.overflow = oldBody.overflow; document.body.style.position = oldBody.position; document.body.style.top = oldBody.top; document.body.style.width = oldBody.width; document.body.style.paddingRight = oldBody.paddingRight;
      window.scrollTo(0, scrollY); openerRef.current?.focus();
    };
  }, [closeCase, selectedCase]);

  const openCase = async (opener: HTMLElement) => {
    if (dragRef.current.moved || selectedCase) { dragRef.current.moved = false; return; }
    openerRef.current = opener;
    window.clearTimeout(transitionTimerRef.current); queuedRef.current = null;
    if (transitioning || previousIndex !== null) flushSync(() => { setPreviousIndex(null); setTransitioning(false); });
    browserRef.current?.style.setProperty('--tilt-x', '0deg'); browserRef.current?.style.setProperty('--tilt-y', '0deg');
    const stack = browserRef.current?.querySelector<HTMLElement>('.work-media-stack'); stack?.style.setProperty('--drag-x', '0px');
    await preloadImage(activeProject); openedAtRef.current = performance.now();
    setSelectedCase(activeProject); setModalPhase('opening');
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => { if (event.pointerType === 'mouse' && event.button !== 0) return; dragRef.current = { id: event.pointerId, startX: event.clientX, lastX: event.clientX, lastTime: performance.now(), velocity: 0, moved: false }; event.currentTarget.setPointerCapture(event.pointerId); };
  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => { const drag = dragRef.current; if (drag.id !== event.pointerId) return; const now = performance.now(), delta = event.clientX - drag.startX; drag.velocity = (event.clientX - drag.lastX) / Math.max(1, now - drag.lastTime); drag.lastX = event.clientX; drag.lastTime = now; if (Math.abs(delta) > 6) { drag.moved = true; setDragging(true); event.currentTarget.dataset.cursor = 'drag'; } event.currentTarget.style.setProperty('--drag-x', `${Math.sign(delta) * Math.min(40, Math.abs(delta) * .32)}px`); };
  const endDrag = (event: React.PointerEvent<HTMLButtonElement>) => { const drag = dragRef.current; if (drag.id !== event.pointerId) return; const delta = event.clientX - drag.startX; event.currentTarget.style.setProperty('--drag-x', '0px'); event.currentTarget.dataset.cursor = 'view-project'; if (Math.abs(delta) > 80 || Math.abs(drag.velocity) > .65) navigate(activeIndex + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1); dragRef.current.id = -1; window.setTimeout(() => setDragging(false), 0); };
  const keydown = (event: React.KeyboardEvent<HTMLElement>) => { if (selectedCase) return; if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(activeIndex - 1, -1); } if (event.key === 'ArrowRight') { event.preventDefault(); navigate(activeIndex + 1, 1); } };

  const MediaLayer = ({ project, incoming, shared = false }: { project: ProjectCase; incoming: boolean; shared?: boolean }) => <motion.div layoutId={shared ? `work-image-${project.id}` : undefined} layout={shared ? 'position' : undefined} className="work-media-layer" style={shared ? { borderRadius: 22 } : undefined} initial={incoming && !reduced ? { clipPath: direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' } : false} animate={{ clipPath: 'inset(0 0 0 0)', opacity: 1 }} transition={shared ? layoutTransition : { duration: reduced ? .25 : 1, ease: reduced ? 'easeOut' : WIPE_EASE }}>
    {project.image && !imgErrors[project.id] ? <motion.img layout={shared ? 'position' : undefined} data-parallax-image src={project.image} alt={`${project.client} — ${project.discipline} showcase`} draggable={false} referrerPolicy="no-referrer" onError={() => setImgErrors(old => ({ ...old, [project.id]: true }))} initial={incoming && !reduced ? { scale: 1.18 } : { scale: 1.06 }} animate={{ scale: 1.06 }} transition={{ duration: reduced ? .25 : 1, ease: WIPE_EASE }}/>: <div className="work-fallback" style={{ background: project.visualTheme.gradient }}><Layers size={30}/><strong>{project.client}</strong><span>{project.headline}</span></div>}
    <div className="work-media-shade"/><div className="work-media-caption"><span>{project.index} · {project.visualTheme.layoutTag}</span><strong style={{ color: project.visualTheme.accentHex }}>{project.metric}</strong></div>
  </motion.div>;

  const modal = selectedCase && typeof document !== 'undefined' ? createPortal(
    <AnimatePresence onExitComplete={() => { const pending = pendingSimilarRef.current; pendingSimilarRef.current = null; setSelectedCase(null); setModalPhase('closed'); window.dispatchEvent(new CustomEvent('nurtive:cursor-retarget')); if (pending) onStartSimilar(pending); }}>
      {modalPhase !== 'closing' && modalPhase !== 'closed' && <motion.div key={`modal-${selectedCase.id}`} className="case-modal" role="presentation" data-cursor="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: reduced ? .2 : CASE_TRANSITION.CLOSE_DURATION, ease: CASE_TRANSITION.EASE } }} transition={{ duration: reduced ? .2 : CASE_TRANSITION.OPEN_DURATION, ease: CASE_TRANSITION.EASE }} onAnimationComplete={() => setModalPhase(phase => phase === 'opening' ? 'open' : phase)} onPointerDown={event => { backdropPressRef.current = event.target === event.currentTarget; }} onClick={event => { const valid = backdropPressRef.current && event.target === event.currentTarget && performance.now() - openedAtRef.current >= 300; backdropPressRef.current = false; if (valid) closeCase(); }}>
        <motion.div ref={modalRef} tabIndex={-1} className="case-modal__panel" role="dialog" aria-modal="true" aria-labelledby={`case-modal-title-${selectedCase.id}`} data-cursor="default" style={{ borderRadius: 28 }} onMouseDown={event => event.stopPropagation()} onPointerDown={event => { if (event.pointerType === 'touch' && event.currentTarget.scrollTop <= 0) swipeRef.current = { id: event.pointerId, startY: event.clientY }; }} onPointerUp={event => { if (swipeRef.current.id === event.pointerId && event.clientY - swipeRef.current.startY > 110) closeCase(); swipeRef.current.id = -1; }} onPointerCancel={() => { swipeRef.current.id = -1; }}>
          <motion.div className="case-modal__hero" style={{ borderRadius: 22 }}>
            {selectedCase.image && !imgErrors[selectedCase.id] ? <motion.img key={`modal-hero-${selectedCase.id}`} className="case-modal__hero-image" src={selectedCase.image} alt={`${selectedCase.client} case study`} draggable={false} initial={reduced ? { opacity: 0 } : CASE_TRANSITION.ENTRANCE_STYLE === 'tilt' ? { opacity: 1, clipPath: 'inset(0 0 0 0)', rotateY: 42, rotateX: 8, scale: .92 } : { opacity: 1, clipPath: 'polygon(0 0, 0 0, 0 0)', scale: 1.15 }} animate={reduced ? { opacity: 1 } : CASE_TRANSITION.ENTRANCE_STYLE === 'tilt' ? { opacity: 1, clipPath: 'inset(0 0 0 0)', rotateY: 0, rotateX: 0, scale: 1 } : { opacity: 1, clipPath: 'polygon(0 0, 200% 0, 0 200%)', rotateX: 0, rotateY: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? .2 : CASE_TRANSITION.OPEN_DURATION, ease: CASE_TRANSITION.EASE }}/>: <div className="work-fallback" style={{ background: selectedCase.visualTheme.gradient }}><Layers size={30}/><strong>{selectedCase.client}</strong></div>}
            {selectedCase.video && <CaseVideoPlayer key={`case-video-${selectedCase.id}`} project={selectedCase} poster={selectedCase.video.poster ? `${VIDEO_BASE_URL}${selectedCase.video.poster}` : selectedCase.image ?? ''} open={modalPhase === 'open'}/>}
          </motion.div>
          <button type="button" aria-label="Close case study" className="case-modal__close" onClick={closeCase}><X size={20}/></button>
          <motion.div className="case-modal__content" initial="hidden" animate="visible" exit="closed" variants={{ hidden: {}, visible: { transition: { delayChildren: reduced ? 0 : CASE_TRANSITION.OPEN_DURATION * .4, staggerChildren: reduced ? 0 : .07 } }, closed: { opacity: 0, transition: { duration: .15 } } }}>
            <motion.p className="case-modal__tag" style={{ color: selectedCase.visualTheme.accentHex }} variants={{ hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 16 }, visible: { opacity: 1, y: 0, transition: { duration: reduced ? .2 : .5 } }, closed: { opacity: 0 } }}>{[selectedCase.discipline, selectedCase.year, selectedCase.domain].filter(Boolean).join(' · ')}</motion.p>
            <div className="headline-mask"><motion.h3 id={`case-modal-title-${selectedCase.id}`} variants={{ hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : '110%' }, visible: { opacity: 1, y: 0, transition: { duration: reduced ? .2 : .55, ease: EASE_OUT_EXPO } }, closed: { opacity: 0 } }}>{selectedCase.client}</motion.h3></div>
            <motion.p className="case-modal__headline" variants={{ hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 16 }, visible: { opacity: 1, y: 0, transition: { duration: .5 } }, closed: { opacity: 0 } }}>{selectedCase.headline}</motion.p>
            <motion.div className="case-modal__divider" variants={{ hidden: { scaleX: reduced ? 1 : 0 }, visible: { scaleX: 1, transition: { duration: .5 } }, closed: { opacity: 0 } }}/>
            {selectedCase.deliverables.length > 0 && <motion.section className="case-project-highlights" variants={{ hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 16 }, visible: { opacity: 1, y: 0, transition: { duration: .5 } }, closed: { opacity: 0 } }}><h4>Project Highlights</h4><ul>{selectedCase.deliverables.map(item => <li key={item}>{item}</li>)}</ul></motion.section>}
            {selectedCase.attribution && <p className="case-attribution">{selectedCase.attribution}</p>}
            <motion.div className="case-modal__actions" variants={{ hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 16 }, visible: { opacity: 1, y: 0, transition: { duration: .5 } }, closed: { opacity: 0 } }}><button className="btn-nurtive-lime" onClick={() => { pendingSimilarRef.current = selectedCase.client; closeCase(); }}>Request a similar scope <ArrowRight size={16}/></button><button className="btn-nurtive-outline" onClick={closeCase}>Close</button>{selectedCase.liveUrl ? <a className="btn-nurtive-lime case-live-link" href={selectedCase.liveUrl} target="_blank" rel="noopener noreferrer">Visit Live Website ↗</a> : SHOW_EMPTY_LIVE_BUTTON && <span className="case-live-link is-disabled" aria-disabled="true" tabIndex={-1}>Live site coming soon</span>}</motion.div>
          </motion.div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>, document.body) : null;

  return <LayoutGroup id="selected-work">
    <section ref={sectionRef} id="work" role="region" aria-roledescription="carousel" aria-label="Flagship client launches" aria-live={paused || manualLive ? 'polite' : 'off'} onKeyDown={keydown} className="work-section" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false); }}>
      <div className="nurtive-ambient-glow" aria-hidden="true" style={{ backgroundColor: activeProject.visualTheme.accentHex }}/><div className="container position-relative work-container">
        <motion.header className="work-header" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .45 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: .12 } } }}><motion.p className="nurtive-kicker work-kicker" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}><motion.i variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }} transition={{ duration: .6, ease: EASE_OUT_EXPO }}/>Selected Work</motion.p><h2 className="work-heading"><span className="headline-mask"><motion.span variants={{ hidden: { y: reduced ? 0 : '110%' }, visible: { y: 0 } }} transition={{ duration: .75, ease: EASE_OUT_EXPO }}>Visit our clients’<br className="work-heading-break"/> flagship launches</motion.span></span></h2><motion.p variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}>Explore interactive case spotlights across branding, demand marketing, and fast custom web builds.</motion.p></motion.header>
        <motion.div className="work-panel" initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: reduced ? 0 : .8, ease: EASE_OUT_EXPO }}><div className="work-grid">
          <motion.div ref={browserRef} layoutId={canShareLayout ? `work-card-${activeProject.id}` : undefined} layout="position" transition={layoutTransition} className="work-browser" style={{ borderRadius: 28 }} data-tilt data-tilt-max="4"><div className="work-browser-bar"><span className="work-browser-dots"><i/><i/><i/></span><span>{activeProject.domain}</span><span style={{ color: activeProject.visualTheme.accentHex }}>{activeProject.year}</span></div><button type="button" className="work-media-button" data-cursor="view-project" aria-label={`Open ${activeProject.client} case study`} onClick={event => openCase(event.currentTarget)} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}><div className="work-media-stack">{previousIndex !== null && <MediaLayer key={`out-${previousIndex}`} project={PORTFOLIO_PROJECTS[previousIndex]} incoming={false}/>}<MediaLayer key={`in-${activeIndex}`} project={activeProject} incoming={transitioning} shared={canShareLayout}/></div></button></motion.div>
          <AnimatePresence mode="wait" initial={false}><motion.article key={activeProject.id} className="work-detail" initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: reduced ? .25 : .3, delay: reduced ? 0 : .25 }}><motion.p layoutId={canShareLayout ? `work-tag-${activeProject.id}` : undefined} className="work-meta" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><strong style={{ color: activeProject.visualTheme.accentHex }}>{activeProject.discipline}</strong></motion.p><div className="headline-mask"><motion.h3 layoutId={canShareLayout ? `work-title-${activeProject.id}` : undefined} initial={reduced ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ delay: reduced ? 0 : .37, duration: .55, ease: EASE_OUT_EXPO }}>{activeProject.client}</motion.h3></div><motion.p className="work-summary" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : .49 }}>{activeProject.summary}</motion.p><motion.div className="work-divider" initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: reduced ? 0 : .61, duration: .5 }}/>{activeProject.results.length > 0 && <div className="work-stats">{activeProject.results.map((result, index) => <motion.div className="work-stat" key={result.label} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : .73 + index * .12 }}><strong style={{ color: activeProject.visualTheme.accentHex }}><ResultValue value={result.value} animate={!reduced}/></strong><span>{result.label}</span></motion.div>)}</div>}<div className="work-actions"><button className="btn-nurtive-lime" data-cursor="view-project" onClick={event => openCase(event.currentTarget)}>View case study <ArrowUpRight size={16}/></button><button className="btn-nurtive-outline" onClick={() => onStartSimilar(activeProject.client)}>Start a similar project <ArrowRight size={16}/></button></div></motion.article></AnimatePresence>
        </div><div className="work-controls"><span className="work-index">{String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span><div className="work-progress">{PORTFOLIO_PROJECTS.map((project, index) => <button key={project.id} aria-label={`Go to ${project.client}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => navigate(index, index > activeIndex ? 1 : -1)}><i ref={el => { progressBarRefs.current[index] = el; }} style={{ transform: `scaleX(${index < activeIndex ? 1 : 0})` }}/></button>)}</div><div className="work-arrows"><button aria-label="Previous project" onClick={() => navigate(activeIndex - 1, -1)}><ArrowLeft size={17}/></button><button aria-label="Next project" onClick={() => navigate(activeIndex + 1, 1)}><ArrowRight size={17}/></button></div></div></motion.div>
      </div>
    </section>
    {modal}
  </LayoutGroup>;
};
