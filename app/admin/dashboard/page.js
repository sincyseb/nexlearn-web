'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from '@/lib/router';
import { getAdminEnquiries, getAdminStats } from '@/lib/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      getAdminStats(),
      getAdminEnquiries({ page: 1, pageSize: 5 }),
    ])
      .then(([statsData, listData]) => {
      if (!active)
        return;
      setStats(statsData);
      setRecent(listData.items);
    })
      .catch((err) => {
      if (active) {
        setError(err instanceof Error ? err.message : 'Unable to load dashboard data.');
      }
    })
      .finally(() => {
      if (active)
        setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const kpiCards = stats
    ? [
      { label: 'Total Enquiries', value: stats.total },
      { label: 'New Enquiries', value: stats.newCount },
      { label: 'Contacted', value: stats.contactedCount },
      { label: 'Interested', value: stats.interestedCount },
      { label: 'Enrolled', value: stats.enrolledCount },
    ]
    : [];

  return (<div className="space-y-8">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-navy">
      Dashboard Overview
      </h1>
      <p className="text-sm text-navy/70">
      Track programme enquiries and conversion progress.
      </p>
    </div>

    <Link to="/admin/dashboard/enquiries" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-teal hover:bg-teal-dark rounded-lg transition-colors whitespace-nowrap shrink-0">
      <span>Manage All Enquiries</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true"/>
    </Link>
    </div>

    {error && (<div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
      {error}
    </div>)}

    {/* KPI Summary Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
    {loading
      ? Array.from({ length: 5 }).map((_, i) => (<div key={i} className="h-24 rounded-xl bg-white border border-navy/10 animate-pulse"/>))
      : kpiCards.map((card) => (<div key={card.label} className="p-5 rounded-xl bg-white border border-navy/10 space-y-1.5">
        <p className="text-xs font-medium text-navy/70">
          {card.label}
        </p>
        <p className="text-3xl font-bold text-navy tabular-nums">
          {card.value}
        </p>
        </div>))}
    </div>

    {/* Recent Enquiries */}
    <div className="rounded-xl bg-white border border-navy/10 overflow-hidden">
    <div className="px-6 py-4 border-b border-navy/10 flex items-center justify-between">
      <h2 className="text-base font-bold text-navy">
      Recent Enquiries
      </h2>
      <Link to="/admin/dashboard/enquiries" className="text-xs font-semibold text-teal hover:underline">
      View All
      </Link>
    </div>

    {loading ? (<div className="p-6 space-y-3">
      {Array.from({ length: 3 }).map((_, idx) => (<div key={idx} className="h-10 bg-soft rounded animate-pulse"/>))}
      </div>) : recent.length === 0 ? (<div className="p-10 text-center space-y-2">
      <p className="text-sm font-semibold text-navy">
        No Enquiries Recorded Yet
      </p>
      <p className="text-xs text-navy/70">
        Submitted enquiries from the public form will appear here.
      </p>
      </div>) : (<div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
        <tr className="border-b border-navy/10 bg-soft/60 text-xs font-semibold text-navy/75">
          <th className="py-3 px-6">Applicant</th>
          <th className="py-3 px-6">Programme</th>
          <th className="py-3 px-6">Background</th>
          <th className="py-3 px-6">Status</th>
          <th className="py-3 px-6">Submitted</th>
          <th className="py-3 px-6 text-right">Action</th>
        </tr>
        </thead>
        <tbody className="divide-y divide-navy/10 text-sm">
        {recent.map((item) => (<tr key={item.id} className="hover:bg-soft/50">
          <td className="py-3.5 px-6">
            <p className="font-semibold text-navy">
            {item.fullName}
            </p>
            <p className="text-xs text-navy/65">{item.email}</p>
          </td>
          <td className="py-3.5 px-6 text-navy/85">
            {item.interestedCourseTitle}
          </td>
          <td className="py-3.5 px-6 text-navy/75">
            {item.currentStatus}
          </td>
          <td className="py-3.5 px-6">
            <span className="text-xs font-semibold text-teal">
            {item.status}
            </span>
          </td>
          <td className="py-3.5 px-6 text-xs text-navy/70 tabular-nums">
            {new Date(item.createdAt).toLocaleDateString()}
          </td>
          <td className="py-3.5 px-6 text-right">
            <Link to={`/admin/dashboard/enquiries/${item.id}`} className="text-xs font-semibold text-teal hover:text-navy">
            Review
            </Link>
          </td>
          </tr>))}
        </tbody>
      </table>
      </div>)}
    </div>
  </div>);
}
