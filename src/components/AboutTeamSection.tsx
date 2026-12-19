import React from 'react';
import { Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AnimatedCounter } from './MotionPrimitives';

type TeamMember = { name: string; role: string; email: string; image: string; image2x: string; phase: string };

const TEAM: TeamMember[] = [
  { name: 'Raihan Kobir', role: 'Co-founder & CMO', email: '0raihankobir0@gmail.com', image: '/team/raihan-portrait-480.webp', image2x: '/team/raihan-portrait-960.webp', phase: '-5s' },
  { name: 'Baseem Wazid', role: 'Founder & CEO | Brand Architect', email: 'baseem.nurtive@gmail.com', image: '/team/baseem-portrait-480.webp', image2x: '/team/baseem-portrait-960.webp', phase: '-18s' },
  { name: 'Minhajur Rahman', role: 'Brand Designer', email: 'minhaz@gmail.com', image: '/team/minhaj-portrait-480.webp', image2x: '/team/minhaj-portrait-960.webp', phase: '-31s' },
];

const Orbit = ({ phase }: { phase: string }) => {
  const gradientId = `about-orbit-${phase.replace('-', 'n')}`;
  return <svg className="about-orbit" style={{ '--orbit-phase': phase } as React.CSSProperties} viewBox="0 0 200 200" aria-hidden="true">
    <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c9f26b"/><stop offset="1" stopColor="#9b8cff"/></linearGradient></defs>
    <g className="about-orbit__spin"><ellipse cx="100" cy="100" rx="96" ry="52" transform="rotate(-24 100 100)" fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.2" opacity=".55"/><circle cx="187.7" cy="61" r="3" fill="#c9f26b"/></g>
  </svg>;
};

export const AboutTeamSection: React.FC = () => {
  const reduced = useReducedMotion();
  return <section id="about" className="about-section">
    <div className="container about-container">
      <div className="about-header">
        <div className="about-intro">
          <p className="nurtive-kicker nurtive-kicker-violet about-kicker">About Nurtive</p>
          <h2><span>Small by design.</span><span>Senior on every sprint.</span></h2>
          <p className="about-lede">Nurtive has nurtured 120+ ambitious brands since 2019. There are no account-manager hand-offs between you and the team building your brand—strategists, designers, and engineers sit in the same room on every decision.</p>
        </div>
        <div className="about-stats" aria-label="Nurtive statistics">
          <div><strong><AnimatedCounter target={6} suffix="+ yrs" duration={1600}/></strong><span>Brand &amp; web craft</span></div>
          <div><strong><AnimatedCounter target={120} suffix="+" duration={1600}/></strong><span>Brands launched</span></div>
          <div><strong><AnimatedCounter target={99} suffix="%" duration={1600}/></strong><span>Partner retention</span></div>
        </div>
      </div>
      <motion.div className="about-team" initial={reduced ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: .16 }}>
        {TEAM.map((member, index) => <motion.article className={`about-member about-member--${index + 1}`} key={member.email} variants={{ hidden: {}, shown: {} }}>
          <motion.div className="about-arch-wrap" variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, shown: { clipPath: 'inset(0% 0 0 0)', transition: { duration: .9, delay: index * .12, ease: [.2, .8, .2, 1] } } }}>
            <div className="about-arch" data-about-parallax>
              <motion.div className="about-orbit-layer" variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: .7, delay: .12 + index * .12 } } }}><Orbit phase={member.phase}/></motion.div>
              <motion.picture className="about-portrait" variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0, transition: { duration: .9, delay: .08 + index * .12, ease: [.2, .8, .2, 1] } } }}>
                <source srcSet={`${member.image} 1x, ${member.image2x} 2x`} type="image/webp"/>
                <img src={member.image} width="480" height="600" sizes="(max-width: 767px) min(380px, 90vw), (max-width: 1023px) 30vw, 420px" loading="lazy" decoding="async" alt={`Portrait of ${member.name}`}/>
              </motion.picture>
            </div>
          </motion.div>
          <motion.div className="about-member__meta" variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { duration: .65, delay: .75 + index * .2, ease: [.2, .8, .2, 1] } } }}>
            <div><h3>{member.name}</h3><p className="about-role">{member.role}</p><a className="about-email" href={`mailto:${member.email}`}>{member.email}</a></div>
            <a className="about-mail" data-cursor="email" href={`mailto:${member.email}`} aria-label={`Email ${member.name}`}><Mail size={18} aria-hidden="true"/></a>
          </motion.div>
        </motion.article>)}
      </motion.div>
    </div>
  </section>;
};
