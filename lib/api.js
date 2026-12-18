const BASE_HEADERS = {
  'Content-Type': 'application/json',
  'X-Requested-With': 'XMLHttpRequest',
};

async function fetchJson(url, init) {
  const res = await fetch(url, {
    credentials: 'include',
    ...init,
    headers: {
      ...BASE_HEADERS,
      ...(init?.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    error.fieldErrors = data.fieldErrors;
    error.retryAfterSeconds = data.retryAfterSeconds;
    throw error;
  }

  return data;
}

export function getSiteSettings() {
  return fetchJson('/api/cms/site-settings');
}

export function getCourses() {
  return fetchJson('/api/cms/courses');
}

export function getCourseBySlug(slug) {
  return fetchJson(`/api/cms/courses/${encodeURIComponent(slug)}`);
}

export function getRoadmapMilestones() {
  return fetchJson('/api/cms/roadmap');
}

export function getEnquiryFormConfig() {
  return fetchJson('/api/cms/enquiry-form');
}

export function submitPublicEnquiry(payload) {
  return fetchJson('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getAdminAuthStatus() {
  return fetchJson('/api/admin/status');
}

export function setupInitialAdmin(payload) {
  return fetchJson('/api/admin/setup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginAdmin(payload) {
  return fetchJson('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function logoutAdmin() {
  return fetchJson('/api/admin/logout', {
    method: 'POST',
  });
}

export function getAdminStats() {
  return fetchJson('/api/admin/stats');
}

export function getAdminEnquiries(params) {
  const qs = new URLSearchParams();
  if (params.search)
    qs.set('search', params.search);
  if (params.courseId && params.courseId !== 'all')
    qs.set('courseId', params.courseId);
  if (params.profession && params.profession !== 'all')
    qs.set('profession', params.profession);
  if (params.status && params.status !== 'all')
    qs.set('status', params.status);
  if (params.dateFrom)
    qs.set('dateFrom', params.dateFrom);
  if (params.dateTo)
    qs.set('dateTo', params.dateTo);
  if (params.page)
    qs.set('page', String(params.page));
  if (params.pageSize)
    qs.set('pageSize', String(params.pageSize));
  return fetchJson(`/api/admin/enquiries?${qs.toString()}`);
}

export function getAdminEnquiryById(id) {
  return fetchJson(`/api/admin/enquiries/${encodeURIComponent(id)}`);
}

export function updateAdminEnquiry(id, payload) {
  return fetchJson(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteAdminEnquiry(id) {
  return fetchJson(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function buildCsvExportUrl(params) {
  const qs = new URLSearchParams();
  if (params.search)
    qs.set('search', params.search);
  if (params.courseId && params.courseId !== 'all')
    qs.set('courseId', params.courseId);
  if (params.status && params.status !== 'all')
    qs.set('status', params.status);
  if (params.dateFrom)
    qs.set('dateFrom', params.dateFrom);
  if (params.dateTo)
    qs.set('dateTo', params.dateTo);
  return `/api/admin/enquiries/export?${qs.toString()}`;
}
