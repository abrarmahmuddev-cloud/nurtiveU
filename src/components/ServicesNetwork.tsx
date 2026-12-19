import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Compass, MousePointer2, TrendingUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CAPABILITY_TAGS, CapabilityTag, DisciplineKey, SERVICE_PILLARS } from '../data/nurtiveData';
import { Reveal } from './MotionPrimitives';

export const DISCIPLINE_THEME: Record<DisciplineKey, { color: string; soft: string }> = {
  marketing: { color: '#c9f26b', soft: 'rgba(201,242,107,.14)' },
  branding: { color: '#9b8cff', soft: 'rgba(155,140,255,.14)' },
  website: { color: '#f4f4ff', soft: 'rgba(244,244,255,.12)' },
};
export const CAPABILITY_CONNECTIONS: Record<string, { primary: DisciplineKey; connects: DisciplineKey[] }> = {
  'paid-acq': { primary: 'marketing', connects: ['marketing'] }, lifecycle: { primary: 'marketing', connects: ['marketing'] },
  'seo-content': { primary: 'marketing', connects: ['marketing', 'website'] }, analytics: { primary: 'marketing', connects: ['marketing', 'website'] },
  positioning: { primary: 'branding', connects: ['marketing', 'branding'] }, 'naming-voice': { primary: 'branding', connects: ['branding', 'marketing'] },
  'visual-id': { primary: 'branding', connects: ['branding', 'website'] }, packaging: { primary: 'branding', connects: ['branding'] },
  'landing-pages': { primary: 'website', connects: ['website', 'marketing'] }, 'design-systems': { primary: 'website', connects: ['website', 'branding'] },
  'web-eng': { primary: 'website', connects: ['website'] }, cms: { primary: 'website', connects: ['website', 'marketing'] },
};
const POS: Record<DisciplineKey, { x: number; y: number }> = { marketing: { x: 23, y: 43 }, branding: { x: 76, y: 28 }, website: { x: 72, y: 76 } };
const ICONS = { marketing: TrendingUp, branding: Compass, website: Code2 };
const SATELLITES = [{x:14,y:17},{x:16,y:34},{x:17,y:65},{x:24,y:83},{x:59,y:7},{x:76,y:8},{x:82,y:19},{x:84,y:40},{x:82,y:61},{x:82,y:85},{x:64,y:92},{x:42,y:89}];
type Selection = { type: 'discipline'; key: DisciplineKey } | { type: 'capability'; tag: CapabilityTag };
const titleFor = (key: DisciplineKey) => SERVICE_PILLARS.find(p => p.key === key)!.title;

export function ServicesNetwork() {
  const reduced = Boolean(useReducedMotion());
  const fallback: Selection = { type: 'discipline', key: 'marketing' };
  const [pinned, setPinned] = useState<Selection | null>(null);
  const [hovered, setHovered] = useState<Selection | null>(null);
  const [filter, setFilter] = useState<'all' | DisciplineKey>('all');
  const [mobileOpen, setMobileOpen] = useState<DisciplineKey>('marketing');
  const [stageScale, setStageScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null), hoverTimerRef = useRef(0);
  const mobileRowsRef = useRef<Partial<Record<DisciplineKey, HTMLDivElement>>>({});
  const active = hovered ?? pinned ?? fallback;
  const activeConnections = active.type === 'discipline' ? [active.key] : CAPABILITY_CONNECTIONS[active.tag.id].connects;
  const accentKey = active.type === 'discipline' ? active.key : CAPABILITY_CONNECTIONS[active.tag.id].primary;
  const pillar = SERVICE_PILLARS.find(p => p.key === accentKey)!;
  const activeTag = active.type === 'capability' ? active.tag : null;
  const positions = useMemo(() => Object.fromEntries(CAPABILITY_TAGS.map((tag, i) => [tag.id, SATELLITES[i]])), []);
  const connectedTags = CAPABILITY_TAGS.filter(tag => CAPABILITY_CONNECTIONS[tag.id].connects.includes(active.type === 'discipline' ? active.key : accentKey));
  const clear = () => { window.clearTimeout(hoverTimerRef.current); setPinned(null); setHovered(null); setFilter('all'); };
  useEffect(() => { const key = (e: KeyboardEvent) => { if (e.key === 'Escape') clear(); }; addEventListener('keydown', key); return () => removeEventListener('keydown', key); }, []);
  useEffect(() => { const stage=stageRef.current; if(!stage) return; let timer=0; const observer=new ResizeObserver(([entry])=>{window.clearTimeout(timer);timer=window.setTimeout(()=>{const {width,height}=entry.contentRect;setStageScale(Math.max(.78,Math.min(1,width/760,height/540)));},100)});observer.observe(stage);return()=>{observer.disconnect();window.clearTimeout(timer)}; }, []);
  useEffect(() => () => window.clearTimeout(hoverTimerRef.current), []);
  const enter = (selection: Selection) => { window.clearTimeout(hoverTimerRef.current); setHovered(selection); };
  const leave = () => { window.clearTimeout(hoverTimerRef.current); hoverTimerRef.current=window.setTimeout(()=>setHovered(null),250); };
  const chooseDiscipline = (key: DisciplineKey) => { setPinned({ type: 'discipline', key }); setFilter(key); setMobileOpen(key); window.setTimeout(()=>mobileRowsRef.current[key]?.scrollIntoView({block:'nearest',behavior:reduced?'auto':'smooth'}),0); };
  const chooseCapability = (tag: CapabilityTag) => { setPinned({ type: 'capability', tag }); setFilter(CAPABILITY_CONNECTIONS[tag.id].primary); };
  const isDisciplineActive = (key: DisciplineKey) => activeConnections.includes(key);
  const isTagActive = (tag: CapabilityTag) => active.type === 'discipline' ? CAPABILITY_CONNECTIONS[tag.id].connects.includes(active.key) : active.tag.id === tag.id;
  const styleVars = Object.fromEntries((Object.keys(DISCIPLINE_THEME) as DisciplineKey[]).flatMap(key => [[`--c-${key}`, DISCIPLINE_THEME[key].color], [`--c-${key}-soft`, DISCIPLINE_THEME[key].soft]])) as React.CSSProperties;

  return <div className="services-network-shell" style={{...styleVars,'--stage-scale':stageScale} as React.CSSProperties}>
    <div className="services-compact-header"><Reveal direction="left" distance={42}><p className="nurtive-kicker">What we do</p><h2>Three disciplines. One growth system.</h2><p className="services-intro">Most agencies specialise in one lane. We keep marketing, branding, and website under one roof so nothing gets lost in the handoff.</p></Reveal><div className="services-filter" role="group" aria-label="Filter capabilities by discipline">{(['all','marketing','branding','website'] as const).map(key => <button key={key} type="button" aria-pressed={filter === key} onClick={() => key === 'all' ? clear() : chooseDiscipline(key)}>{key === 'all' ? 'All' : titleFor(key)}</button>)}</div></div>
    <div className="services-desktop-grid"><div className="services-network-column"><div ref={stageRef} className="services-network" onClick={e => { if (e.target === e.currentTarget) clear(); }}>
      <svg className="services-network__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><circle className="network-orbit" cx="50" cy="50" r="13"/>{(Object.keys(POS) as DisciplineKey[]).map(key => <line key={`hub-${key}`} style={{ '--line-color': DISCIPLINE_THEME[key].color } as React.CSSProperties} className={isDisciplineActive(key)?'is-active':'is-dim'} x1="50" y1="50" x2={POS[key].x} y2={POS[key].y}/>)}{CAPABILITY_TAGS.flatMap(tag => CAPABILITY_CONNECTIONS[tag.id].connects.map(key => <line key={`${tag.id}-${key}`} style={{ '--line-color': DISCIPLINE_THEME[key].color, '--line-delay': `${CAPABILITY_TAGS.indexOf(tag)*.03}s` } as React.CSSProperties} className={`${key===CAPABILITY_CONNECTIONS[tag.id].primary?'is-primary':'is-cross'} ${isTagActive(tag)&&isDisciplineActive(key)?'is-active':'is-dim'}`} x1={POS[key].x} y1={POS[key].y} x2={positions[tag.id].x} y2={positions[tag.id].y}/>))}</svg>
      <motion.div className="network-hub" initial={reduced?false:{opacity:0,scale:.7}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}><span>Growth<br/>system</span></motion.div>
      {(Object.keys(POS) as DisciplineKey[]).map((key,index) => { const item=SERVICE_PILLARS.find(p=>p.key===key)!; const Icon=ICONS[key]; const count=CAPABILITY_TAGS.filter(t=>CAPABILITY_CONNECTIONS[t.id].connects.includes(key)).length; const activeNode=isDisciplineActive(key); return <motion.button key={key} type="button" data-cursor="inspect" aria-label={`${item.title}: ${CAPABILITY_TAGS.filter(t=>CAPABILITY_CONNECTIONS[t.id].connects.includes(key)).map(t=>t.label).join(', ')}`} aria-pressed={pinned?.type==='discipline'&&pinned.key===key} className={`network-discipline network-discipline--${key} ${activeNode?'is-active':'is-dim'}`} style={{left:`${POS[key].x}%`,top:`${POS[key].y}%`,'--node-accent':DISCIPLINE_THEME[key].color} as React.CSSProperties} initial={reduced?false:{opacity:0,scale:.7}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:reduced?0:.25+index*.12}} onMouseEnter={()=>enter({type:'discipline',key})} onMouseLeave={leave} onFocus={()=>enter({type:'discipline',key})} onBlur={leave} onClick={()=>chooseDiscipline(key)}><span className="network-discipline__circle"><Icon size={16}/><strong>{item.title}</strong></span><span className="network-discipline__label"><small>{item.subtitle}</small><em>{count} capabilities</em></span></motion.button>;})}
      {CAPABILITY_TAGS.map((tag,index)=>{const map=CAPABILITY_CONNECTIONS[tag.id], activePill=isTagActive(tag), main=active.type==='discipline'&&map.connects.includes(active.key)?active.key:map.primary, secondary=map.connects.find(key=>key!==main);return <motion.button key={tag.id} type="button" data-cursor="inspect" aria-label={`${tag.label}: connects ${map.connects.map(titleFor).join(' and ')}`} aria-pressed={pinned?.type==='capability'&&pinned.tag.id===tag.id} className={`network-capability ${activePill?'is-active':'is-dim'}`} style={{left:`${positions[tag.id].x}%`,top:`${positions[tag.id].y}%`,'--pill-accent':DISCIPLINE_THEME[main].color,'--pill-soft':DISCIPLINE_THEME[main].soft,'--pill-delay':`${index*.03}s`} as React.CSSProperties} initial={reduced?false:{opacity:0,scale:.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:reduced?0:.65+index*.04}} onMouseEnter={()=>enter({type:'capability',tag})} onMouseLeave={leave} onFocus={()=>enter({type:'capability',tag})} onBlur={leave} onClick={()=>chooseCapability(tag)}><i/><span>{tag.label}</span>{secondary&&<i className="network-capability__secondary" style={{background:DISCIPLINE_THEME[secondary].color}}/>}</motion.button>})}
    </div><div className="services-network__meta"><div className="services-network__legend" aria-label="Discipline color legend">{(Object.keys(DISCIPLINE_THEME) as DisciplineKey[]).map(key=><button key={key} onClick={()=>chooseDiscipline(key)}><i style={{background:DISCIPLINE_THEME[key].color}}/>{titleFor(key)}</button>)}<span><i className="legend-dash"/>Shared</span></div><p className="services-network__helper"><MousePointer2 size={13}/>Hover to inspect. Click to keep selected.</p></div></div>
    <div className="services-readout" aria-live="polite">
      <div className="services-readout__eyebrow"><span><i style={{background:DISCIPLINE_THEME[accentKey].color}}/>Capability index</span>{pinned&&<button onClick={clear}>Clear selection ✕</button>}</div>
      <AnimatePresence mode="wait" initial={false}><motion.div className="services-readout__content" key={active.type==='discipline'?active.key:active.tag.id} initial={reduced?{opacity:0}:{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?.15:.2}}>
        <h3 style={{'--readout-accent':DISCIPLINE_THEME[accentKey].color} as React.CSSProperties}>{activeTag?activeTag.label:pillar.title}</h3>
        <p className="services-readout__subtitle">{activeTag?<>{'Connects '}{CAPABILITY_CONNECTIONS[activeTag.id].connects.map((key,i)=><React.Fragment key={key}>{i>0?' and ':''}<strong style={{color:DISCIPLINE_THEME[key].color}}>{titleFor(key)}</strong></React.Fragment>)}</>:pillar.subtitle}</p>
        <div className="services-readout__body"><div><p>{activeTag?activeTag.detail:pillar.description}</p>{activeTag&&<p className="services-readout__ownership"><strong>Primary discipline:</strong> {titleFor(CAPABILITY_CONNECTIONS[activeTag.id].primary)}{CAPABILITY_CONNECTIONS[activeTag.id].connects.length>1&&<><br/><strong>Also supports:</strong> {CAPABILITY_CONNECTIONS[activeTag.id].connects.filter(k=>k!==CAPABILITY_CONNECTIONS[activeTag.id].primary).map(titleFor).join(' · ')}</>}</p>}</div><div>{activeTag?<><h4>Connected disciplines</h4><div className="services-readout__discipline-pills">{CAPABILITY_CONNECTIONS[activeTag.id].connects.map(key=><span key={key} style={{color:DISCIPLINE_THEME[key].color,borderColor:DISCIPLINE_THEME[key].color}}>{titleFor(key)}</span>)}</div></>:<><h4>Connected capabilities <small>({connectedTags.length})</small></h4><ul>{connectedTags.map(tag=>{const other=CAPABILITY_CONNECTIONS[tag.id].connects.find(key=>key!==accentKey);return <li key={tag.id}><span><i style={{background:DISCIPLINE_THEME[accentKey].color}}/>{other&&<i className="secondary" style={{background:DISCIPLINE_THEME[other].color}}/>}</span><b>{tag.label}</b>{other&&<small>also {titleFor(other)}</small>}</li>})}</ul></>}</div></div>
      </motion.div></AnimatePresence>
    </div>
    </div>
    <div className="services-mobile-list">{SERVICE_PILLARS.map(item=><div ref={node=>{mobileRowsRef.current[item.key]=node??undefined}} className="services-mobile-row" key={item.key}><button type="button" aria-expanded={mobileOpen===item.key} onClick={()=>chooseDiscipline(item.key)}><i style={{background:DISCIPLINE_THEME[item.key].color}}/><span><strong>{item.title}</strong><small>{item.subtitle}</small></span></button>{mobileOpen===item.key&&<motion.div initial={reduced?false:{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}><p>{item.description}</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul><div>{CAPABILITY_TAGS.filter(t=>CAPABILITY_CONNECTIONS[t.id].connects.includes(item.key)).map(tag=><button data-cursor="inspect" key={tag.id} onClick={()=>chooseCapability(tag)}>{tag.label}</button>)}</div></motion.div>}</div>)}</div>
  </div>;
}
