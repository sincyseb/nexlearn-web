'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { IconByName } from '../ui/IconByName';

export function LearningRoadmap({ milestones }) {
  const prefersReducedMotion = useReducedMotion();

  const sorted = [...milestones].sort((a, b) => a.order - b.order);

  // Compute desktop SVG node anchor coordinates along a smooth horizontal wave
  const nodePositions = [
    { x: 110, y: 170 },
    { x: 345, y: 95 },
    { x: 580, y: 170 },
    { x: 815, y: 95 },
    { x: 1050, y: 170 },
  ];

  const pathD = 'M 110 170 C 210 170, 245 95, 345 95 C 445 95, 480 170, 580 170 C 680 170, 715 95, 815 95 C 915 95, 950 170, 1050 170';

  return (<section id="learning-journey" className="py-20 bg-white border-b border-navy/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-2xl mb-14 space-y-3">
      <p className="text-sm font-semibold text-teal">
      Learning Journey
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy">
      A Structured Path from Fundamentals to Implementation
      </h2>
      <p className="text-base text-navy/75 leading-relaxed">
      Every stage builds practical competence in ERP workflows, system
      configuration, and real-world deployment scenarios.
      </p>
    </div>

    {/* Desktop Horizontal Curved SVG Roadmap */}
    <div className="hidden lg:block">
      <div className="relative">
      {/* Top Alternating Cards (Even indices: 0, 2, 4 -> indices 1 & 3 sit above or below cleanly) */}
      <div className="grid grid-cols-5 gap-4 mb-3">
        {sorted.slice(0, 5).map((item, idx) => {
      const isTop = idx % 2 === 1;
      return (<div key={item._id} className="min-h-[150px] flex items-end">
          {isTop ? (<motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, delay: idx * 0.12 }} className="w-full p-5 rounded-xl bg-soft border border-teal/20">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal text-white shrink-0">
              <IconByName name={item.icon} className="w-4 h-4"/>
              </span>
              <span className="font-mono text-xs font-semibold text-teal tabular-nums">
              0{idx + 1}
              </span>
            </div>
            <h3 className="text-base font-bold text-navy mb-1">
              {item.title}
            </h3>
            <p className="text-xs leading-relaxed text-navy/75">
              {item.description}
            </p>
            </motion.div>) : (<div className="w-full" aria-hidden="true"/>)}
          </div>);
    })}
      </div>

      {/* Curved SVG Path Layer */}
      <div className="relative w-full h-[240px]">
        <svg viewBox="0 0 1160 240" className="w-full h-full overflow-visible" fill="none" aria-hidden="true">
        <defs>
          <filter id="roadmap-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
          </filter>
        </defs>

        {/* Base track */}
        <path d={pathD} stroke="#087E8B" strokeOpacity="0.18" strokeWidth="4" strokeLinecap="round"/>

        {/* Animated path drawing */}
        <motion.path d={pathD} stroke="#087E8B" strokeWidth="4" strokeLinecap="round" initial={prefersReducedMotion ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1.4, ease: 'easeInOut' }}/>

        {/* Glowing traveling indicator */}
        {!prefersReducedMotion && (<circle r="7" fill="#36C9B3" filter="url(#roadmap-glow)">
          <animateMotion dur="6s" repeatCount="indefinite" path={pathD}/>
          </circle>)}

        {/* Sequential milestone markers */}
        {sorted.slice(0, 5).map((item, idx) => {
      const pos = nodePositions[idx] || {
        x: 110 + idx * 235,
        y: idx % 2 === 1 ? 95 : 170,
      };
      return (<motion.g key={item._id} initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.35, delay: idx * 0.15 }}>
            <circle cx={pos.x} cy={pos.y} r="18" fill="#FFFFFF" stroke="#087E8B" strokeWidth="3"/>
            <circle cx={pos.x} cy={pos.y} r="7" fill="#36C9B3"/>
          </motion.g>);
    })}
        </svg>
      </div>

      {/* Bottom Alternating Cards (Odd indices: 0, 2, 4) */}
      <div className="grid grid-cols-5 gap-4 mt-3">
        {sorted.slice(0, 5).map((item, idx) => {
      const isBottom = idx % 2 === 0;
      return (<div key={item._id} className="min-h-[150px] flex items-start">
          {isBottom ? (<motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, delay: idx * 0.12 }} className="w-full p-5 rounded-xl bg-soft border border-teal/20">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-navy text-mint shrink-0">
              <IconByName name={item.icon} className="w-4 h-4"/>
              </span>
              <span className="font-mono text-xs font-semibold text-teal tabular-nums">
              0{idx + 1}
              </span>
            </div>
            <h3 className="text-base font-bold text-navy mb-1">
              {item.title}
            </h3>
            <p className="text-xs leading-relaxed text-navy/75">
              {item.description}
            </p>
            </motion.div>) : (<div className="w-full" aria-hidden="true"/>)}
          </div>);
    })}
      </div>
      </div>
    </div>

    {/* Mobile & Tablet Vertical Roadmap (zero horizontal overflow) */}
    <div className="lg:hidden relative pl-8 space-y-6 before:content-[''] before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-teal/25">
      {sorted.map((item, idx) => (<motion.div key={item._id} initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.35, delay: idx * 0.08 }} className="relative p-5 rounded-xl bg-soft border border-teal/20">
        <span className="absolute -left-[25px] top-6 w-4 h-4 rounded-full bg-mint border-2 border-teal" aria-hidden="true"/>
        <div className="flex items-center gap-3 mb-2">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-navy text-mint shrink-0">
          <IconByName name={item.icon} className="w-4 h-4"/>
        </span>
        <span className="font-mono text-xs font-semibold text-teal tabular-nums">
          Stage 0{idx + 1}
        </span>
        </div>
        <h3 className="text-lg font-bold text-navy mb-1">
        {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-navy/75">
        {item.description}
        </p>
      </motion.div>))}
    </div>
    </div>
  </section>);
}
