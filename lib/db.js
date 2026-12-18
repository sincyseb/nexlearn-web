import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ENQUIRIES_FILE)) {
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readAllEnquiries() {
  ensureStorage();
  try {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }
  catch {
    return [];
  }
}

function writeAllEnquiries(records) {
  ensureStorage();
  const tempFile = path.join(DATA_DIR, `enquiries.${crypto.randomBytes(6).toString('hex')}.tmp`);
  fs.writeFileSync(tempFile, JSON.stringify(records, null, 2), 'utf-8');
  fs.renameSync(tempFile, ENQUIRIES_FILE);
}

export function checkDuplicateSubmission(email, courseId, windowMinutes = 5) {
  const normalizedEmail = email.trim().toLowerCase();
  const cutoff = Date.now() - windowMinutes * 60 * 1000;
  const records = readAllEnquiries();

  return records.some((entry) => entry.email.toLowerCase() === normalizedEmail &&
    entry.interestedCourseId === courseId &&
    new Date(entry.createdAt).getTime() >= cutoff);
}

export function createEnquiry(payload) {
  const records = readAllEnquiries();
  const now = new Date().toISOString();

  const record = {
    id: crypto.randomUUID(),
    fullName: payload.fullName.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    interestedCourseId: payload.interestedCourseId,
    interestedCourseTitle: payload.interestedCourseTitle,
    currentStatus: payload.currentStatus,
    additionalMessage: payload.additionalMessage.trim(),
    privacyConsent: payload.privacyConsent,
    conditionalDetails: payload.conditionalDetails,
    status: 'New',
    internalNotes: '',
    createdAt: now,
    updatedAt: now,
  };

  records.unshift(record);
  writeAllEnquiries(records);
  return record;
}

export function queryEnquiries(options = {}) {
  let items = readAllEnquiries();

  const search = (options.search || '').trim().toLowerCase();
  if (search) {
    items = items.filter((item) => item.fullName.toLowerCase().includes(search) ||
      item.email.toLowerCase().includes(search) ||
      item.phone.toLowerCase().includes(search));
  }

  if (options.courseId && options.courseId !== 'all') {
    items = items.filter((item) => item.interestedCourseId === options.courseId);
  }

  if (options.profession && options.profession !== 'all') {
    items = items.filter((item) => item.currentStatus === options.profession);
  }

  if (options.status && options.status !== 'all') {
    items = items.filter((item) => item.status === options.status);
  }

  if (options.dateFrom) {
    const fromTime = new Date(options.dateFrom).getTime();
    if (!Number.isNaN(fromTime)) {
      items = items.filter((item) => new Date(item.createdAt).getTime() >= fromTime);
    }
  }

  if (options.dateTo) {
    const toDate = new Date(options.dateTo);
    if (!Number.isNaN(toDate.getTime())) {
      toDate.setHours(23, 59, 59, 999);
      items = items.filter((item) => new Date(item.createdAt).getTime() <= toDate.getTime());
    }
  }

  // Sort newest first
  items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const total = items.length;
  const pageSize = Math.min(Math.max(Number(options.pageSize) || 10, 1), 100);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(Number(options.page) || 1, 1), totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    page,
    pageSize,
    totalPages,
  };
}

export function getEnquiryById(id) {
  const items = readAllEnquiries();
  return items.find((item) => item.id === id) ?? null;
}

export function updateEnquiry(id, updates) {
  const items = readAllEnquiries();
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1)
    return null;

  const existing = items[idx];
  const updated = {
    ...existing,
    status: updates.status !== undefined ? updates.status : existing.status,
    internalNotes: updates.internalNotes !== undefined
      ? updates.internalNotes
      : existing.internalNotes,
    updatedAt: new Date().toISOString(),
  };

  items[idx] = updated;
  writeAllEnquiries(items);
  return updated;
}

export function deleteEnquiry(id) {
  const items = readAllEnquiries();
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) {
    return false;
  }
  writeAllEnquiries(filtered);
  return true;
}

export function getEnquiryStats() {
  const items = readAllEnquiries();
  return {
    total: items.length,
    newCount: items.filter((i) => i.status === 'New').length,
    contactedCount: items.filter((i) => i.status === 'Contacted').length,
    followUpCount: items.filter((i) => i.status === 'Follow-up').length,
    interestedCount: items.filter((i) => i.status === 'Interested').length,
    enrolledCount: items.filter((i) => i.status === 'Enrolled').length,
    notInterestedCount: items.filter((i) => i.status === 'Not Interested').length,
  };
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  // Neutralize CSV formula injection (=, +, -, @, tab, CR)
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function exportEnquiriesToCsv(options = {}) {
  const { items } = queryEnquiries({ ...options, page: 1, pageSize: 10000 });

  const headers = [
    'ID',
    'Created At',
    'Full Name',
    'Email',
    'Phone',
    'Interested Programme',
    'Applicant Status',
    'Enquiry Status',
    'Conditional Details',
    'Additional Message',
    'Internal Notes',
  ];

  const rows = items.map((item) => [
    escapeCsvCell(item.id),
    escapeCsvCell(item.createdAt),
    escapeCsvCell(item.fullName),
    escapeCsvCell(item.email),
    escapeCsvCell(item.phone),
    escapeCsvCell(item.interestedCourseTitle),
    escapeCsvCell(item.currentStatus),
    escapeCsvCell(item.status),
    escapeCsvCell(Object.entries(item.conditionalDetails || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join(' | ')),
    escapeCsvCell(item.additionalMessage),
    escapeCsvCell(item.internalNotes),
  ]);

  return [headers.map(escapeCsvCell).join(','), ...rows.map((r) => r.join(','))].join('\r\n');
}