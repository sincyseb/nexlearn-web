import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';
import { COURSE_BY_SLUG_QUERY, ENQUIRY_FORM_CONFIG_QUERY, PUBLISHED_COURSES_QUERY, ROADMAP_MILESTONES_QUERY, SITE_SETTINGS_QUERY, } from './queries';

const seedPath = path.join(process.cwd(), 'data/sanity-seed.json');

function loadSeedData() {
  const raw = fs.readFileSync(seedPath, 'utf-8');
  return JSON.parse(raw);
}

function getSanityServerClient() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
    process.env.VITE_SANITY_PROJECT_ID ||
    process.env.SANITY_PROJECT_ID ||
    '';

  if (!projectId.trim()) {
    return null;
  }

  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ||
    process.env.VITE_SANITY_DATASET ||
    process.env.SANITY_DATASET ||
    'production';

  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ||
    process.env.VITE_SANITY_API_VERSION ||
    process.env.SANITY_API_VERSION ||
    '2025-01-01';

  const token = process.env.SANITY_API_READ_TOKEN || undefined;

  return createClient({
    projectId: projectId.trim(),
    dataset,
    apiVersion,
    token,
    useCdn: !token,
  });
}

export async function getSiteSettings() {
  const client = getSanityServerClient();
  const seed = loadSeedData();

  if (client) {
    try {
      const remote = await client.fetch(SITE_SETTINGS_QUERY);
      if (remote) {
        return {
          ...seed.siteSettings,
          ...remote,
          hero: { ...seed.siteSettings.hero, ...(remote.hero || {}) },
          aboutErpNext: {
            ...seed.siteSettings.aboutErpNext,
            ...(remote.aboutErpNext || {}),
          },
          placementAssistance: {
            ...seed.siteSettings.placementAssistance,
            ...(remote.placementAssistance || {}),
          },
          whoCanJoin: {
            ...seed.siteSettings.whoCanJoin,
            ...(remote.whoCanJoin || {}),
          },
          benefits: {
            ...seed.siteSettings.benefits,
            ...(remote.benefits || {}),
          },
          finalCta: {
            ...seed.siteSettings.finalCta,
            ...(remote.finalCta || {}),
          },
          contact: { ...seed.siteSettings.contact, ...(remote.contact || {}) },
          footer: { ...seed.siteSettings.footer, ...(remote.footer || {}) },
          approvedFaculty: Array.isArray(remote.approvedFaculty)
            ? remote.approvedFaculty
            : [],
        };
      }
    }
    catch (error) {
      console.error('[Sanity] Failed to fetch siteSettings, using local fallback:', error);
    }
  }

  return seed.siteSettings;
}

export async function getCourses() {
  const client = getSanityServerClient();
  const seed = loadSeedData();

  if (client) {
    try {
      const remote = await client.fetch(PUBLISHED_COURSES_QUERY);
      if (Array.isArray(remote) && remote.length > 0) {
        return remote.filter((c) => c.isPublished === true);
      }
    }
    catch (error) {
      console.error('[Sanity] Failed to fetch courses, using local fallback:', error);
    }
  }

  return seed.courses.filter((c) => c.isPublished === true);
}

export async function getCourseBySlug(slug) {
  const client = getSanityServerClient();
  const seed = loadSeedData();

  if (client) {
    try {
      const remote = await client.fetch(COURSE_BY_SLUG_QUERY, {
        slug,
      });
      if (remote && remote.isPublished === true) {
        return remote;
      }
    }
    catch (error) {
      console.error('[Sanity] Failed to fetch course by slug, using local fallback:', error);
    }
  }

  const found = seed.courses.find((c) => c.slug === slug && c.isPublished === true);
  return found ?? null;
}

export async function getRoadmapMilestones() {
  const client = getSanityServerClient();
  const seed = loadSeedData();

  if (client) {
    try {
      const remote = await client.fetch(ROADMAP_MILESTONES_QUERY);
      if (Array.isArray(remote) && remote.length > 0) {
        return [...remote].sort((a, b) => a.order - b.order);
      }
    }
    catch (error) {
      console.error('[Sanity] Failed to fetch roadmap milestones, using local fallback:', error);
    }
  }

  return [...seed.roadmapMilestones].sort((a, b) => a.order - b.order);
}

export async function getEnquiryFormConfig() {
  const client = getSanityServerClient();
  const seed = loadSeedData();

  if (client) {
    try {
      const remote = await client.fetch(ENQUIRY_FORM_CONFIG_QUERY);
      if (remote && Array.isArray(remote.commonFields)) {
        return {
          ...seed.enquiryFormConfig,
          ...remote,
          conditionalGroups: {
            ...seed.enquiryFormConfig.conditionalGroups,
            ...(remote.conditionalGroups || {}),
          },
        };
      }
    }
    catch (error) {
      console.error('[Sanity] Failed to fetch enquiryFormConfig, using local fallback:', error);
    }
  }

  return seed.enquiryFormConfig;
}
