export const ALLOWED_ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'Follow-up',
  'Interested',
  'Enrolled',
  'Not Interested',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,20}$/;

function sanitizeText(value, maxLength = 500) {
  if (typeof value !== 'string')
    return '';
  return value.trim().slice(0, maxLength);
}

export function validateEnquiryInput(body, formConfig, publishedCourses) {
  const errors = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, errors: { _form: 'Invalid request payload.' } };
  }

  const data = body;

  const fullName = sanitizeText(data.fullName, 120);
  const email = sanitizeText(data.email, 160).toLowerCase();
  const phone = sanitizeText(data.phone, 30);
  const interestedCourseId = sanitizeText(data.interestedCourseId, 100);
  const currentStatus = sanitizeText(data.currentStatus, 60);
  const additionalMessage = sanitizeText(data.additionalMessage, 1500);
  const privacyConsent = data.privacyConsent === true;

  const commonMap = new Map(formConfig.commonFields.map((f) => [f.name, f]));

  if (commonMap.get('fullName')?.visible !== false) {
    if (commonMap.get('fullName')?.required && fullName.length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
  }

  if (commonMap.get('email')?.visible !== false) {
    if (commonMap.get('email')?.required && !EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (commonMap.get('phone')?.visible !== false) {
    if (commonMap.get('phone')?.required && !PHONE_REGEX.test(phone)) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
  }

  const matchedCourse = publishedCourses.find((c) => c._id === interestedCourseId || c.slug === interestedCourseId);
  if (commonMap.get('interestedCourseId')?.visible !== false) {
    if (commonMap.get('interestedCourseId')?.required && !matchedCourse) {
      errors.interestedCourseId = 'Please select a published programme.';
    }
  }

  const validStatuses = [
    'Student',
    'Working Professional',
    'Not Currently Working',
  ];
  if (!validStatuses.includes(currentStatus)) {
    errors.currentStatus = 'Please select your current status.';
  }

  if (!privacyConsent) {
    errors.privacyConsent =
      'Please accept the privacy consent to submit your enquiry.';
  }

  // Validate dynamic conditional fields from Sanity config
  const conditionalDetails = {};
  const rawConditional = data.conditionalDetails &&
    typeof data.conditionalDetails === 'object' &&
    !Array.isArray(data.conditionalDetails)
    ? data.conditionalDetails
    : {};

  if (validStatuses.includes(currentStatus)) {
    const groupFields = formConfig.conditionalGroups[currentStatus] || [];
    for (const field of groupFields) {
      if (!field.visible)
        continue;
      const val = sanitizeText(rawConditional[field.name], 300);
      if (field.required && val.length === 0) {
        errors[`conditional.${field.name}`] = `${field.label} is required.`;
      }
      if (val.length > 0) {
        conditionalDetails[field.name] = val;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    payload: {
      fullName,
      email,
      phone,
      interestedCourseId: matchedCourse ? matchedCourse._id : interestedCourseId,
      interestedCourseTitle: matchedCourse ? matchedCourse.title : 'General Enquiry',
      currentStatus,
      additionalMessage,
      privacyConsent,
      conditionalDetails,
    },
  };
}
