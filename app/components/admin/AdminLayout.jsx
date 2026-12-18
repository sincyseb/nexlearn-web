'use client';

import { ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, X, } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, OutletContext, useLocation, useNavigate } from '@/lib/router';
import { getAdminAuthStatus, logoutAdmin } from '@/lib/api';

export function AdminLayout({ children }) {
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let active = true;
    getAdminAuthStatus()
      .then((status) => {
      if (!active)
        return;
      if (!status.authenticated || !status.admin) {
        navigate('/admin/login', { replace: true });
        return;
      }
      setAdmin(status.admin);
    })
      .catch(() => {
      if (active)
        navigate('/admin/login', { replace: true });
    })
      .finally(() => {
      if (active)
        setChecking(false);
    });

    return () => {
      active = false;
    };
  }, [navigate]);

  async function handleLogout() {
    await logoutAdmin().catch(() => undefined);
    navigate('/admin/login', { replace: true });
  }

  if (checking || !admin) {
    return (<div className="min-h-screen bg-navy flex items-center justify-center text-white">
    <p className="text-sm font-medium text-soft/80">
      Verifying administrator session...
    </p>
    </div>);
  }

  const navItems = [
    {
      label: 'Overview',
      to: '/admin/dashboard',
      icon: LayoutDashboard,
      active: location.pathname === '/admin/dashboard',
    },
    {
      label: 'Enquiries',
      to: '/admin/dashboard/enquiries',
      icon: Inbox,
      active: location.pathname.startsWith('/admin/dashboard/enquiries'),
    },
  ];

  return (<div className="min-h-screen bg-soft text-navy flex">
    {/* Desktop Sidebar */}
    <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-navy text-white shrink-0">
    <div className="h-16 px-6 flex items-center border-b border-white/10">
      <Link to="/admin/dashboard" className="text-lg font-bold tracking-tight">
      NexLearn Admin
      </Link>
    </div>

    <nav aria-label="Admin navigation" className="flex-1 p-4 space-y-1.5">
      {navItems.map((item) => {
      const Icon = item.icon;
      return (<Link key={item.to} to={item.to} className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${item.active
          ? 'bg-teal text-white'
          : 'text-soft/75 hover:bg-white/10 hover:text-white'}`}>
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true"/>
        <span>{item.label}</span>
        </Link>);
    })}

      <div className="pt-4 mt-4 border-t border-white/10">
      <Link to="/" className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-soft/75 hover:bg-white/10 hover:text-white transition-colors">
        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true"/>
        <span>Public Website</span>
      </Link>
      </div>
    </nav>

    <div className="p-4 border-t border-white/10 space-y-3">
      <div className="px-2">
      <p className="text-xs font-semibold text-white truncate">
        {admin.fullName}
      </p>
      <p className="text-xs text-soft/60 truncate">{admin.email}</p>
      </div>
      <button type="button" onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-soft/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
      <LogOut className="w-4 h-4 shrink-0" aria-hidden="true"/>
      <span>Sign Out</span>
      </button>
    </div>
    </aside>

    {/* Main Content Area */}
    <div className="flex-1 flex flex-col min-w-0">
    <header className="h-16 bg-white border-b border-navy/10 px-4 sm:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
      <button type="button" aria-label="Toggle admin menu" onClick={() => setMobileNavOpen((prev) => !prev)} className="lg:hidden p-2 rounded-lg text-navy hover:bg-soft">
        {mobileNavOpen ? (<X className="w-5 h-5"/>) : (<Menu className="w-5 h-5"/>)}
      </button>
      <span className="text-sm font-semibold text-navy">
        Enquiry Management Console
      </span>
      </div>

      <div className="flex items-center gap-4">
      <span className="hidden sm:inline text-xs text-navy/70">
        Signed in as {admin.email}
      </span>
      <button type="button" onClick={handleLogout} className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-navy bg-soft rounded-lg">
        <LogOut className="w-3.5 h-3.5" aria-hidden="true"/>
        <span>Sign Out</span>
      </button>
      </div>
    </header>

    {mobileNavOpen && (<div className="lg:hidden bg-navy text-white p-4 space-y-2">
      {navItems.map((item) => (<Link key={item.to} to={item.to} onClick={() => setMobileNavOpen(false)} className="block px-3.5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/10">
        {item.label}
        </Link>))}
      <Link to="/" onClick={() => setMobileNavOpen(false)} className="block px-3.5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/10">
        Public Website
      </Link>
      </div>)}

    <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
      <OutletContext.Provider value={{ admin }}>{children}</OutletContext.Provider>
    </main>
    </div>
  </div>);
}
