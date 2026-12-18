// Shared GROQ queries for the external Sanity CMS project

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  brandName,
  websiteDescription,
  hero {
    heading,
    supportingText,
    brandLine,
    primaryCtaLabel,
    primaryCtaHref,
    secondaryCtaLabel,
    secondaryCtaHref,
    "heroImageUrl": coalesce(heroImage.asset->url, heroImageUrl)
  },
  aboutErpNext {
    heading,
    whatIsErpNext,
    howErpSupportsBusiness,
    howErpNextConnects,
    whySkillsValuable,
    "diagramImageUrl": coalesce(diagramImage.asset->url, diagramImageUrl),
    connectedModules
  },
  placementAssistance,
  whoCanJoin,
  benefits,
  finalCta,
  contact,
  footer,
  "approvedFaculty": coalesce(approvedFaculty, [])
}`;

export const PUBLISHED_COURSES_QUERY = `*[_type == "course" && isPublished == true && !(_id in path("drafts.**"))] | order(order asc, title asc){
  _id,
  "slug": slug.current,
  title,
  "imageUrl": coalesce(image.asset->url, imageUrl),
  shortDescription,
  fullDescription,
  duration,
  trainingHours,
  format,
  highlights,
  objectives,
  curriculum,
  projects,
  isPublished
}`;

export const COURSE_BY_SLUG_QUERY = `*[_type == "course" && slug.current == $slug && isPublished == true && !(_id in path("drafts.**"))][0]{
  _id,
  "slug": slug.current,
  title,
  "imageUrl": coalesce(image.asset->url, imageUrl),
  shortDescription,
  fullDescription,
  duration,
  trainingHours,
  format,
  highlights,
  objectives,
  curriculum,
  projects,
  isPublished
}`;

export const ROADMAP_MILESTONES_QUERY = `*[_type == "roadmapMilestone" && !(_id in path("drafts.**"))] | order(order asc){
  _id,
  order,
  title,
  description,
  icon
}`;

export const ENQUIRY_FORM_CONFIG_QUERY = `*[_type == "enquiryFormConfig"][0]{
  heading,
  subheading,
  submitButtonLabel,
  privacyPolicyText,
  commonFields[] | order(order asc),
  conditionalGroups {
    "Student": studentFields[] | order(order asc),
    "Working Professional": workingProfessionalFields[] | order(order asc),
    "Not Currently Working": notWorkingFields[] | order(order asc)
  }
}`;
