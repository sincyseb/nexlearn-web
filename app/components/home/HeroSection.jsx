'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/router';
import { ResilientImage } from '../ui/ResilientImage';

export function HeroSection({ hero }) {
  const prefersReducedMotion = useReducedMotion();

  function handleSecondaryClick(href) {
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (<section className="relative overflow-hidden bg-navy text-white">
    {/* Subtle architectural geometric SVG grid & connected learning nodes */}
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
    <svg className="w-full h-full opacity-25" viewBox="0 0 1440 720" fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
      <pattern id="nexlearn-grid" width="72" height="72" patternUnits="userSpaceOnUse">
        <path d="M 72 0 L 0 0 0 72" stroke="#36C9B3" strokeOpacity="0.18" strokeWidth="1"/>
      </pattern>
      </defs>
      <rect width="1440" height="720" fill="url(#nexlearn-grid)"/>
      {/* Connected node paths */}
      <motion.path d="M 120 580 C 310 510, 420 220, 680 260 C 890 290, 1080 120, 1340 180" stroke="#36C9B3" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.4, ease: 'easeOut' }}/>
      <motion.path d="M 80 180 C 260 220, 440 480, 740 440 C 980 410, 1150 540, 1360 460" stroke="#087E8B" strokeOpacity="0.55" strokeWidth="1.5" initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.6, delay: 0.15, ease: 'easeOut' }}/>
      {/* Geometric learning nodes */}
      {[
      { cx: 120, cy: 580 },
      { cx: 680, cy: 260 },
      { cx: 1340, cy: 180 },
      { cx: 740, cy: 440 },
    ].map((node, index) => (<motion.g key={index} initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0 }} animate={prefersReducedMotion
        ? { opacity: 1 }
        : { scale: 1, opacity: 1, y: [0, -6, 0] }} transition={{
        duration: 4.5,
        delay: index * 0.35,
        repeat: prefersReducedMotion ? 0 : Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
      }}>
        <circle cx={node.cx} cy={node.cy} r="14" stroke="#36C9B3" strokeOpacity="0.35" strokeWidth="1.5"/>
        <circle cx={node.cx} cy={node.cy} r="4.5" fill="#36C9B3"/>
      </motion.g>))}
    </svg>
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
      {/* Left Focal Copy */}
      <motion.div className="lg:col-span-6 flex flex-col justify-center space-y-6" initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
      <p className="text-sm sm:text-base font-semibold tracking-wide text-mint">
        {hero.brandLine}
      </p>

      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-white">
        {hero.heading}
      </h1>

      <p className="text-base sm:text-lg leading-relaxed text-soft/85 max-w-xl">
        {hero.supportingText}
      </p>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <Link to={hero.primaryCtaHref} className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy bg-mint hover:bg-mint-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
        <span>{hero.primaryCtaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true"/>
        </Link>

        {hero.secondaryCtaHref.startsWith('/#') ? (<button type="button" onClick={() => handleSecondaryClick(hero.secondaryCtaHref)} className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
          {hero.secondaryCtaLabel}
        </button>) : (<Link to={hero.secondaryCtaHref} className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
          {hero.secondaryCtaLabel}
        </Link>)}
      </div>
      </motion.div>

      {/* Right Focal Visual */}
      <motion.div className="lg:col-span-6 flex items-stretch" initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
      <div className="relative w-full rounded-xl overflow-hidden border border-white/15 bg-navy-900">
        <ResilientImage src={hero.heroImageUrl} alt="NexLearn ERPNext practical learning studio" fallbackTitle="NexLearn ERPNext Training" className="w-full h-72 sm:h-96 lg:h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent pointer-events-none" aria-hidden="true"/>
      </div>
      </motion.div>
    </div>
    </div>
  </section>);
}
