import React from 'react';
import { ServicesNetwork } from './ServicesNetwork';

export const ServicesMap: React.FC = () => <section id="services" className="services-section position-relative overflow-hidden">
  <div aria-hidden="true" className="nurtive-ambient-glow" style={{ backgroundColor: 'var(--nurtive-lime)' }}/>
  <div className="container position-relative services-container">
    <ServicesNetwork/>
  </div>
</section>;
