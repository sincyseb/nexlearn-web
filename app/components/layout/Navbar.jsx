'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from '@/lib/router';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Learning Journey', to: '/learning-journey' },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ brandName }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function handleNavClick(to) {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const targetId = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
      else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (<header className="sticky top-0 z-40 w-full bg-navy/95 backdrop-blur-md border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
    {/* Zone 1: Brand wordmark */}
    <Link to="/" onClick={() => setMobileOpen(false)} className="text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint rounded">
      {brandName}
    </Link>

    {/* Zone 2: Single-line navigation links */}
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
      {NAV_ITEMS.map((item) => {
      const isActive = item.to === '/'
        ? location.pathname === '/' && !location.hash
        : !item.to.startsWith('/#') && location.pathname.startsWith(item.to);
      return (<button key={item.label} type="button" onClick={() => handleNavClick(item.to)} className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint rounded-t ${isActive
          ? 'text-mint border-mint'
          : 'text-soft/85 border-transparent hover:text-white hover:border-mint/60'}`}>
        {item.label}
        </button>);
    })}
    </nav>

    {/* Zone 3: Primary CTA */}
    <div className="flex items-center gap-3 shrink-0">
      <Link to="/enquire" onClick={() => setMobileOpen(false)} className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-navy bg-mint hover:bg-mint-dark rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
      Enquire Now
      </Link>

      <button type="button" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((prev) => !prev)} className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">
      {mobileOpen ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
      </button>
    </div>
    </div>

    {/* Mobile Drawer */}
    {mobileOpen && (<div className="lg:hidden bg-navy border-t border-white/10 px-4 py-4 space-y-2">
      <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
      {NAV_ITEMS.map((item) => (<button key={item.label} type="button" onClick={() => handleNavClick(item.to)} className="w-full text-left px-3 py-2.5 text-sm font-medium text-soft hover:bg-white/10 rounded-lg transition-colors min-h-[44px]">
        {item.label}
        </button>))}
      <div className="pt-2">
        <Link to="/enquire" onClick={() => setMobileOpen(false)} className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-navy bg-mint hover:bg-mint-dark rounded-lg transition-colors min-h-[44px]">
        Enquire Now
        </Link>
      </div>
      </nav>
    </div>)}
  </header>);
}

