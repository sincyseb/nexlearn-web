'use client';

import { Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@/lib/router';
import { getAdminAuthStatus, loginAdmin, setupInitialAdmin, } from '@/lib/api';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    getAdminAuthStatus()
      .then((status) => {
      if (!active)
        return;
      if (status.authenticated) {
        navigate('/admin/dashboard', { replace: true });
        return;
      }
      setSetupRequired(status.setupRequired);
    })
      .catch(() => {
      if (active)
        setError('Unable to reach authentication service.');
    })
      .finally(() => {
      if (active)
        setChecking(false);
    });

    return () => {
      active = false;
    };
  }, [navigate]);

  async function handleLogin(e) {
    e.preventDefault();
    if (submitting)
      return;
    setError(null);
    setSubmitting(true);

    try {
      await loginAdmin({ email, password });
      navigate('/admin/dashboard', { replace: true });
    }
    catch (err) {
      const apiErr = err;
      setError(apiErr.message || 'Sign-in failed.');
    }
    finally {
      setSubmitting(false);
    }
  }

  async function handleSetup(e) {
    e.preventDefault();
    if (submitting)
      return;
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await setupInitialAdmin({ fullName, email, password });
      navigate('/admin/dashboard', { replace: true });
    }
    catch (err) {
      const apiErr = err;
      setError(apiErr.message || 'Unable to complete administrator setup.');
    }
    finally {
      setSubmitting(false);
    }
  }

  if (checking) {
    return (<div className="min-h-screen bg-navy flex items-center justify-center text-white">
    <p className="text-sm text-soft/80">Checking administrator access...</p>
    </div>);
  }

  return (<div className="min-h-screen bg-navy flex flex-col justify-center items-center p-4 sm:p-6">
    <div className="w-full max-w-md space-y-6">
    <div className="text-center space-y-2">
      <Link to="/" className="text-2xl font-bold tracking-tight text-white">
      NexLearn
      </Link>
      <p className="text-sm text-mint font-medium">
      Authorized Administrator Portal
      </p>
    </div>

    <div className="p-6 sm:p-8 rounded-xl bg-white border border-white/15 space-y-6">
      <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-navy text-mint flex items-center justify-center shrink-0">
        {setupRequired ? (<ShieldCheck className="w-5 h-5" aria-hidden="true"/>) : (<Lock className="w-5 h-5" aria-hidden="true"/>)}
      </div>
      <div>
        <h1 className="text-xl font-bold text-navy">
        {setupRequired
      ? 'First-Run Admin Setup'
      : 'Administrator Sign In'}
        </h1>
        <p className="text-xs text-navy/70">
        {setupRequired
      ? 'Claim the single administrator account for this workspace.'
      : 'Restricted to authorized NexLearn staff.'}
        </p>
      </div>
      </div>

      {error && (<div role="alert" className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
        {error}
      </div>)}

      {setupRequired ? (<form onSubmit={handleSetup} className="space-y-4">
        <div className="space-y-1.5">
        <label htmlFor="setup-name" className="block text-xs font-semibold text-navy">
          Full Name
        </label>
        <input id="setup-name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Administrator Name" className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
        </div>

        <div className="space-y-1.5">
        <label htmlFor="setup-email" className="block text-xs font-semibold text-navy">
          Administrator Email
        </label>
        <input id="setup-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@nexlearn.edu" className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
        </div>

        <div className="space-y-1.5">
        <label htmlFor="setup-password" className="block text-xs font-semibold text-navy">
          Password (minimum 8 characters)
        </label>
        <input id="setup-password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
        </div>

        <div className="space-y-1.5">
        <label htmlFor="setup-confirm" className="block text-xs font-semibold text-navy">
          Confirm Password
        </label>
        <input id="setup-confirm" type="password" required minLength={8} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
        </div>

        <button type="submit" disabled={submitting} className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal hover:bg-teal-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer">
        {submitting ? 'Creating Account...' : 'Create Admin Account'}
        </button>
      </form>) : (<form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1.5">
        <label htmlFor="login-email" className="block text-xs font-semibold text-navy">
          Administrator Email
        </label>
        <input id="login-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@nexlearn.edu" className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
        </div>

        <div className="space-y-1.5">
        <label htmlFor="login-password" className="block text-xs font-semibold text-navy">
          Password
        </label>
        <input id="login-password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
        </div>

        <button type="submit" disabled={submitting} className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal hover:bg-teal-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer">
        {submitting ? 'Signing In...' : 'Sign In'}
        </button>
      </form>)}
    </div>

    <div className="text-center">
      <Link to="/" className="text-xs font-medium text-soft/75 hover:text-mint transition-colors">
      Return to NexLearn Public Website
      </Link>
    </div>
    </div>
  </div>);
}
