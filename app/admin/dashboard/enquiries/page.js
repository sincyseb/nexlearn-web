'use client';

import { Download, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from '@/lib/router';
import { buildCsvExportUrl, deleteAdminEnquiry, getAdminEnquiries, getCourses, } from '@/lib/api';

const STATUS_OPTIONS = [
  'all',
  'New',
  'Contacted',
  'Follow-up',
  'Interested',
  'Enrolled',
  'Not Interested',
];
const PROFESSION_OPTIONS = [
  'all',
  'Student',
  'Working Professional',
  'Other',
];

export default function AdminEnquiriesPage() {
  const [profession, setProfession] = useState('all');
  const [courses, setCourses] = useState([]);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState('');
  const [courseId, setCourseId] = useState('all');
  const [status, setStatus] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getCourses()
      .then(setCourses)
      .catch(() => undefined);
  }, []);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAdminEnquiries({
        search,
        courseId,
        profession, 
        status,
        dateFrom,
        dateTo,
        page,
        pageSize: 10,
      });
      setItems(res.items);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load enquiries.');
    }
    finally {
      setLoading(false);
    }
  }, [search, courseId, profession, status, dateFrom, dateTo, page]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  async function confirmDelete() {
    if (!deleteTarget || deleting)
      return;
    setDeleting(true);
    try {
      await deleteAdminEnquiry(deleteTarget.id);
      setDeleteTarget(null);
      await loadEnquiries();
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete enquiry.');
    }
    finally {
      setDeleting(false);
    }
  }

  const csvUrl = buildCsvExportUrl({ search, courseId, profession, status, dateFrom, dateTo });

  return (<div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-navy">
      Enquiries
      </h1>
      <p className="text-sm text-navy/70 tabular-nums">
      {total} total matching records
      </p>
    </div>

    <a href={csvUrl} download className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-navy bg-white hover:bg-navy hover:text-white border border-navy/20 rounded-lg transition-colors whitespace-nowrap shrink-0">
      <Download className="w-4 h-4" aria-hidden="true"/>
      <span>Export CSV</span>
    </a>
    </div>

  
{/* Filters & Search */}
<div className="p-4 sm:p-5 rounded-xl bg-white border border-navy/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-7 gap-4">

  {/* Search */}
  <div className="lg:col-span-2 relative min-w-0">
    <label htmlFor="enquiry-search" className="sr-only">
      Search by name, email, or phone
    </label>

    <Search className="w-4 h-4 text-navy/50 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />

    <input
      id="enquiry-search"
      type="text"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setPage(1);
      }}
      placeholder="Search name, email, or phone..."
      className="w-full min-w-0 pl-9 pr-3 py-2 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"
    />
  </div>

  {/* Course Filter */}
  <div className="min-w-0">
    <label htmlFor="filter-course" className="sr-only">
      Filter by course
    </label>

    <select
      id="filter-course"
      value={courseId}
      onChange={(e) => {
        setCourseId(e.target.value);
        setPage(1);
      }}
      className="w-full min-w-0 px-3 py-2 text-sm rounded-lg border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-teal"
    >
      <option value="all">All Programmes</option>
      {courses.map((c) => (
        <option key={c._id} value={c._id}>
          {c.title}
        </option>
      ))}
    </select>
  </div>

  {/* Profession Filter */}
  <div className="min-w-0">
    <label htmlFor="filter-profession" className="sr-only">
      Filter by profession
    </label>
    <select
      id="filter-profession"
      value={profession}
      onChange={(e) => {
        setProfession(e.target.value);
        setPage(1);
      }}
      className="w-full min-w-0 px-3 py-2 text-sm rounded-lg border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-teal"
    >
      {PROFESSION_OPTIONS.map((opt) => (
        <option key={opt} value={opt}>
          {opt === 'all' ? 'All Professions' : opt}
        </option>
      ))}
    </select>
  </div>

  {/* Status Filter */}
  <div className="min-w-0">
    <label htmlFor="filter-status" className="sr-only">
      Filter by status
    </label>

    <select
      id="filter-status"
      value={status}
      onChange={(e) => {
        setStatus(e.target.value);
        setPage(1);
      }}
      className="w-full min-w-0 px-3 py-2 text-sm rounded-lg border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-teal"
    >
      {STATUS_OPTIONS.map((opt) => (
        <option key={opt} value={opt}>
          {opt === 'all' ? 'All Statuses' : opt}
        </option>
      ))}
    </select>
  </div>

  {/* From Date */}
  <div className="min-w-0">
    <input
      type="date"
      aria-label="Filter from date"
      value={dateFrom}
      onChange={(e) => {
        setDateFrom(e.target.value);
        setPage(1);
      }}
      className="w-full min-w-0 px-2.5 py-2 text-xs rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"
    />
  </div>

  {/* To Date */}
  <div className="min-w-0">
    <input
      type="date"
      aria-label="Filter to date"
      value={dateTo}
      onChange={(e) => {
        setDateTo(e.target.value);
        setPage(1);
      }}
      className="w-full min-w-0 px-2.5 py-2 text-xs rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"
    />
  </div>

</div>


    {error && (<div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
      {error}
    </div>)}

    {/* Enquiries Table */}
    <div className="rounded-xl bg-white border border-navy/10 overflow-hidden">
    {loading ? (<div className="p-6 space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (<div key={i} className="h-11 bg-soft rounded animate-pulse"/>))}
      </div>) : items.length === 0 ? (<div className="p-12 text-center space-y-2">
      <p className="text-base font-semibold text-navy">
        No Matching Enquiries
      </p>
      <p className="text-sm text-navy/70">
        Try clearing your filters or search query.
      </p>
      </div>) : (<div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
        <tr className="border-b border-navy/10 bg-soft/60 text-xs font-semibold text-navy/75">
          <th className="py-3 px-5">Name</th>
          <th className="py-3 px-5">Contact</th>
          <th className="py-3 px-5">Programme</th>
          <th className="py-3 px-5">Status</th>
          <th className="py-3 px-5">Date</th>
          <th className="py-3 px-5 text-right">Actions</th>
        </tr>
        </thead>
        <tbody className="divide-y divide-navy/10 text-sm">
        {items.map((item) => (<tr key={item.id} className="hover:bg-soft/50">
          <td className="py-3.5 px-5">
            <p className="font-semibold text-navy">
            {item.fullName}
            </p>
            <p className="text-xs text-navy/65">
            {item.currentStatus}
            </p>
          </td>
          <td className="py-3.5 px-5">
            <p className="text-xs text-navy">{item.email}</p>
            <p className="text-xs text-navy/70 tabular-nums">
            {item.phone}
            </p>
          </td>
          <td className="py-3.5 px-5 text-navy/85">
            {item.interestedCourseTitle}
          </td>
          <td className="py-3.5 px-5">
            <span className="text-xs font-semibold text-teal">
            {item.status}
            </span>
          </td>
          <td className="py-3.5 px-5 text-xs text-navy/70 tabular-nums">
            {new Date(item.createdAt).toLocaleDateString()}
          </td>
          <td className="py-3.5 px-5 text-right space-x-3 whitespace-nowrap">
            <Link to={`/admin/dashboard/enquiries/${item.id}`} className="text-xs font-semibold text-teal hover:text-navy">
            View
            </Link>
            <button type="button" aria-label={`Delete enquiry from ${item.fullName}`} onClick={() => setDeleteTarget(item)} className="inline-flex items-center text-xs font-semibold text-red-700 hover:text-red-900 cursor-pointer">
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true"/>
            </button>
          </td>
          </tr>))}
        </tbody>
      </table>
      </div>)}

    {/* Pagination */}
    <div className="px-6 py-4 border-t border-navy/10 flex items-center justify-between text-xs text-navy/75">
      <span className="tabular-nums">
      Page {page} of {totalPages}
      </span>
      <div className="flex items-center gap-2">
      <button type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1.5 rounded-lg border border-navy/20 disabled:opacity-40 hover:bg-soft cursor-pointer">
        Previous
      </button>
      <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1.5 rounded-lg border border-navy/20 disabled:opacity-40 hover:bg-soft cursor-pointer">
        Next
      </button>
      </div>
    </div>
    </div>

    {/* Delete Confirmation Modal */}
    {deleteTarget && (<div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-navy/60 flex items-center justify-center p-4">
      <div className="max-w-md w-full p-6 rounded-xl bg-white border border-navy/15 space-y-4">
      <h2 className="text-lg font-bold text-navy">
        Delete Enquiry?
      </h2>
      <p className="text-sm text-navy/80">
        Are you sure you want to permanently delete the enquiry from{' '}
        <span className="font-semibold">{deleteTarget.fullName}</span>?
        This action cannot be undone.
      </p>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={() => setDeleteTarget(null)} className="px-4 py-2 text-sm font-semibold text-navy bg-soft rounded-lg cursor-pointer">
        Cancel
        </button>
        <button type="button" disabled={deleting} onClick={confirmDelete} className="px-4 py-2 text-sm font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg cursor-pointer">
        {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
      </div>
    </div>)}
  </div>);
}
