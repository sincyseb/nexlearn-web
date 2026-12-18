'use client';

import { ArrowLeft, Check, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from '@/lib/router';
import { deleteAdminEnquiry, getAdminEnquiryById, updateAdminEnquiry, } from '@/lib/api';

const STATUS_OPTIONS = [
  'New',
  'Contacted',
  'Follow-up',
  'Interested',
  'Enrolled',
  'Not Interested',
];

function formatKeyLabel(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase());
}

export default function AdminEnquiryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [record, setRecord] = useState(null);
  const [status, setStatus] = useState('New');
  const [internalNotes, setInternalNotes] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!id)
      return;
    let active = true;
    setLoading(true);

    getAdminEnquiryById(id)
      .then((data) => {
      if (!active)
        return;
      setRecord(data);
      setStatus(data.status);
      setInternalNotes(data.internalNotes || '');
    })
      .catch((err) => {
      if (active) {
        setError(err instanceof Error ? err.message : 'Enquiry not found.');
      }
    })
      .finally(() => {
      if (active)
        setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [id]);

  async function handleSave(e) {
    e.preventDefault();
    if (!id || saving)
      return;
    setSaving(true);
    setSavedNotice(false);
    setError(null);

    try {
      const updated = await updateAdminEnquiry(id, { status, internalNotes });
      setRecord(updated);
      setSavedNotice(true);
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save changes.');
    }
    finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!id)
      return;
    try {
      await deleteAdminEnquiry(id);
      navigate('/admin/dashboard/enquiries', { replace: true });
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete enquiry.');
      setShowDeleteConfirm(false);
    }
  }

  if (loading) {
    return (<div className="p-8 rounded-xl bg-white border border-navy/10 animate-pulse h-64"/>);
  }

  if (error || !record) {
    return (<div className="p-8 rounded-xl bg-white border border-navy/10 space-y-4">
    <p className="text-base font-semibold text-navy">
      {error || 'Enquiry record could not be loaded.'}
    </p>
    <Link to="/admin/dashboard/enquiries" className="inline-flex items-center gap-2 text-sm font-semibold text-teal">
      <ArrowLeft className="w-4 h-4" aria-hidden="true"/>
      <span>Back to Enquiries</span>
    </Link>
    </div>);
  }

  const conditionalEntries = Object.entries(record.conditionalDetails || {});

  return (<div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
    <Link to="/admin/dashboard/enquiries" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-navy">
      <ArrowLeft className="w-4 h-4" aria-hidden="true"/>
      <span>Back to Enquiries</span>
    </Link>

    <button type="button" onClick={() => setShowDeleteConfirm(true)} className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-700 bg-white hover:bg-red-50 border border-red-200 rounded-lg cursor-pointer">
      <Trash2 className="w-3.5 h-3.5" aria-hidden="true"/>
      <span>Delete Enquiry</span>
    </button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    {/* Left: Applicant Details */}
    <div className="lg:col-span-7 space-y-6">
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-navy/10 space-y-6">
      <div className="border-b border-navy/10 pb-4">
        <p className="font-mono text-xs text-teal tabular-nums mb-1">
        Reference: {record.id.slice(0, 8).toUpperCase()}
        </p>
        <h1 className="text-2xl font-bold text-navy">
        {record.fullName}
        </h1>
        <p className="text-sm text-navy/70">
        Submitted {new Date(record.createdAt).toLocaleString()}
        </p>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
        <dt className="text-xs font-semibold text-navy/60">
          Email Address
        </dt>
        <dd className="font-medium text-navy mt-0.5">
          {record.email}
        </dd>
        </div>
        <div>
        <dt className="text-xs font-semibold text-navy/60">
          Phone / WhatsApp
        </dt>
        <dd className="font-medium text-navy mt-0.5 tabular-nums">
          {record.phone}
        </dd>
        </div>
        <div>
        <dt className="text-xs font-semibold text-navy/60">
          Interested Programme
        </dt>
        <dd className="font-medium text-navy mt-0.5">
          {record.interestedCourseTitle}
        </dd>
        </div>
        <div>
        <dt className="text-xs font-semibold text-navy/60">
          Applicant Status
        </dt>
        <dd className="font-medium text-navy mt-0.5">
          {record.currentStatus}
        </dd>
        </div>
      </dl>

      {conditionalEntries.length > 0 && (<div className="pt-4 border-t border-navy/10 space-y-3">
        <h2 className="text-sm font-bold text-navy">
          {record.currentStatus} Background Details
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {conditionalEntries.map(([key, value]) => (<div key={key}>
            <dt className="text-xs font-semibold text-navy/60">
            {formatKeyLabel(key)}
            </dt>
            <dd className="font-medium text-navy mt-0.5">
            {value}
            </dd>
          </div>))}
        </dl>
        </div>)}

      <div className="pt-4 border-t border-navy/10 space-y-1.5">
        <h2 className="text-sm font-bold text-navy">
        Additional Message
        </h2>
        <p className="text-sm text-navy/80 leading-relaxed whitespace-pre-wrap">
        {record.additionalMessage || 'No additional message provided.'}
        </p>
      </div>
      </div>
    </div>

    {/* Right: Status & Private Internal Notes */}
    <div className="lg:col-span-5">
      <form onSubmit={handleSave} className="p-6 sm:p-8 rounded-xl bg-white border border-navy/10 space-y-5">
      <h2 className="text-lg font-bold text-navy">
        Follow-Up &amp; Internal Notes
      </h2>

      <div className="space-y-1.5">
        <label htmlFor="enquiry-status" className="block text-xs font-semibold text-navy">
        Enquiry Status
        </label>
        <select id="enquiry-status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 bg-white focus:outline-none focus:ring-2 focus:ring-teal">
        {STATUS_OPTIONS.map((opt) => (<option key={opt} value={opt}>
          {opt}
          </option>))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="internal-notes" className="block text-xs font-semibold text-navy">
        Internal Notes (Private — Admin Only)
        </label>
        <textarea id="internal-notes" rows={6} value={internalNotes} onChange={(e) => setInternalNotes(e.target.value)} placeholder="Record call summaries, follow-up dates, or cohort preferences..." className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-navy/20 focus:outline-none focus:ring-2 focus:ring-teal"/>
      </div>

      {savedNotice && (<div className="flex items-center gap-2 text-xs font-semibold text-teal">
        <Check className="w-4 h-4" aria-hidden="true"/>
        <span>Changes saved successfully.</span>
        </div>)}

      <button type="submit" disabled={saving} className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal hover:bg-teal-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer">
        {saving ? 'Saving...' : 'Save Status & Notes'}
      </button>
      </form>
    </div>
    </div>

    {showDeleteConfirm && (<div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-navy/60 flex items-center justify-center p-4">
      <div className="max-w-md w-full p-6 rounded-xl bg-white border border-navy/15 space-y-4">
      <h2 className="text-lg font-bold text-navy">
        Delete Enquiry?
      </h2>
      <p className="text-sm text-navy/80">
        Permanently remove {record.fullName}&apos;s enquiry and internal
        notes?
      </p>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 text-sm font-semibold text-navy bg-soft rounded-lg cursor-pointer">
        Cancel
        </button>
        <button type="button" onClick={handleDelete} className="px-4 py-2 text-sm font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg cursor-pointer">
        Delete
        </button>
      </div>
      </div>
    </div>)}
  </div>);
}
