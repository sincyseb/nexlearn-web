'use client';

import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from '@/lib/router';

export function Footer({ settings }) {
  const location = useLocation();
  const navigate = useNavigate();

  function handleLinkClick(href) {
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
      else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (<footer id="contact" className="bg-navy-900 text-soft border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
      {/* Brand Column */}
      <div className="lg:col-span-4 space-y-4">
      <Link to="/" className="inline-block text-2xl font-bold tracking-tight text-white">
        {settings.brandName}
      </Link>
      <p className="text-sm leading-relaxed text-soft/75 max-w-sm">
        {settings.websiteDescription}
      </p>
      <p className="text-sm font-medium text-mint">
        {settings.hero.brandLine}
      </p>
      </div>

      {/* Navigation Column */}
      <div className="lg:col-span-3 space-y-4">
      <h3 className="text-sm font-semibold text-white">Navigation</h3>
      <ul className="space-y-2.5">
        {settings.footer.navigationLinks.map((nav) => (<li key={nav.label}>
          <button type="button" onClick={() => handleLinkClick(nav.href)} className="text-sm text-soft/75 hover:text-mint transition-colors cursor-pointer">
          {nav.label}
          </button>
        </li>))}
      </ul>
      </div>

      {/* Contact Details Column (fetched strictly from Sanity Site Settings) */}
      <div className="lg:col-span-5 space-y-4">
      <h3 className="text-sm font-semibold text-white">Contact Details</h3>
      <div className="space-y-3 text-sm text-soft/80">
        <div className="flex items-start gap-3">
        <Mail className="w-4 h-4 text-mint mt-0.5 shrink-0" aria-hidden="true"/>
        <a href={`mailto:${settings.contact.email}`} className="hover:text-mint transition-colors">
          {settings.contact.email}
        </a>
        </div>
        <div className="flex items-start gap-3">
        <Phone className="w-4 h-4 text-mint mt-0.5 shrink-0" aria-hidden="true"/>
        <a href={`tel:${settings.contact.phone.replace(/\s+/g, '')}`} className="hover:text-mint transition-colors tabular-nums">
          {settings.contact.phone}
        </a>
        </div>
        <div className="flex items-start gap-3">
        <MessageCircle className="w-4 h-4 text-mint mt-0.5 shrink-0" aria-hidden="true"/>
        <span>WhatsApp: {settings.contact.whatsapp}</span>
        </div>
        <div className="flex items-start gap-3">
        <MapPin className="w-4 h-4 text-mint mt-0.5 shrink-0" aria-hidden="true"/>
        <span>{settings.contact.address}</span>
        </div>
      </div>

      {settings.contact.socialLinks.length > 0 && (<div className="pt-2 flex flex-wrap items-center gap-4">
        {settings.contact.socialLinks.map((social) => (<a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-soft/75 hover:text-mint transition-colors underline underline-offset-4 decoration-white/20">
          {social.platform}
          </a>))}
        </div>)}
      </div>
    </div>

    <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-soft/60">
      <p>{settings.footer.copyrightText}</p>
      <Link to="/admin/login" className="text-soft/60 hover:text-mint transition-colors">
      Admin Portal
      </Link>
    </div>
    </div>
  </footer>);
}
