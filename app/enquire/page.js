'use client';

import { CheckCircle2, Loader2 } from 'lucide-react';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext, useSearchParams } from '@/lib/router';
import { getEnquiryFormConfig, submitPublicEnquiry } from '@/lib/api';

function EnquirePage() {
  const { courses } = useOutletContext();
  const [searchParams] = useSearchParams();
  const preselectedCourse = searchParams.get('course') || '';

  const [config, setConfig] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [configError, setConfigError] = useState(null);

  const [commonValues, setCommonValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    interestedCourseId: preselectedCourse,
    currentStatus: '',
    additionalMessage: '',
  });
  const [conditionalValues, setConditionalValues] = useState({});
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    let active = true;
    getEnquiryFormConfig()
      .then((data) => {
      if (!active)
        return;
      setConfig(data);
    })
      .catch((err) => {
      if (!active)
        return;
      setConfigError(err instanceof Error ? err.message : 'Unable to load enquiry form.');
    })
      .finally(() => {
      if (active)
        setLoadingConfig(false);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (preselectedCourse && courses.some((c) => c._id === preselectedCourse)) {
      setCommonValues((prev) => ({
        ...prev,
        interestedCourseId: preselectedCourse,
      }));
    }
  }, [preselectedCourse, courses]);

  const sortedCommonFields = useMemo(() => {
    if (!config)
      return [];
    return [...config.commonFields]
      .filter((f) => f.visible)
      .sort((a, b) => a.order - b.order);
  }, [config]);

  const activeStatus = commonValues.currentStatus;

  const sortedConditionalFields = useMemo(() => {
    if (!config || !activeStatus)
      return [];
    const group = config.conditionalGroups[activeStatus];
    if (!Array.isArray(group))
      return [];
    return [...group].filter((f) => f.visible).sort((a, b) => a.order - b.order);
  }, [config, activeStatus]);

  function handleCommonChange(name, value) {
    setCommonValues((prev) => ({ ...prev, [name]: value }));
    if (name === 'currentStatus') {
      setConditionalValues({});
    }
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function handleConditionalChange(name, value) {
    setConditionalValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[`conditional.${name}`];
      return next;
    });
  }

  function validateClient() {
    const errors = {};
    if (!config)
      return errors;

    for (const field of sortedCommonFields) {
      const val = (commonValues[field.name] || '').trim();
      if (field.required && !val) {
        errors[field.name] = `${field.label} is required.`;
      }
      else if (
        field.type === 'email' &&
        val &&
        !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val.trim())
      ) {
        errors[field.name] = 'Please enter a valid email address.';
      } else if (field.type === 'tel' &&
        val &&
        !/^[+\d][\d\s\-()]{6,20}$/.test(val)) {
        errors[field.name] = 'Please enter a valid phone number.';
      }
    }

    for (const field of sortedConditionalFields) {
      const val = (conditionalValues[field.name] || '').trim();
      if (field.required && !val) {
        errors[`conditional.${field.name}`] = `${field.label} is required.`;
      }
    }

    if (!privacyConsent) {
      errors.privacyConsent = 'Please confirm privacy consent before submitting.';
    }

    return errors;
  }

  async function handleSubmit(e) {
  e.preventDefault();

  console.log('[1] Submit button clicked');

  if (submitting) {
    console.log('[2] Already submitting');
    return;
  }

  setSubmitError(null);

  const clientErrors = validateClient();

  console.log('[3] Client validation:', clientErrors);

  if (Object.keys(clientErrors).length > 0) {
    console.log('[4] Client validation failed');

    setFieldErrors(clientErrors);
    return;
  }

  setSubmitting(true);

  try {
    console.log('[5] Calling enquiry API');

    const selectedCourse = courses.find(
      (c) => c._id === commonValues.interestedCourseId
    );

    const payload = {
      fullName: commonValues.fullName,
      email: commonValues.email.trim(),
      phone: commonValues.phone,
      interestedCourseId: commonValues.interestedCourseId,
      interestedCourseTitle: selectedCourse?.title || '',
      currentStatus: commonValues.currentStatus,
      additionalMessage: commonValues.additionalMessage || '',
      privacyConsent,
      conditionalDetails: conditionalValues,
    };

    console.log('[6] Enquiry payload:', payload);

    const res = await submitPublicEnquiry(payload);

    console.log('[7] API success response:', res);

    setSubmittedRef({
      referenceId: res.referenceId,
      message: res.message,
    });

    setFieldErrors({});

  } catch (err) {
    console.error('[8] Enquiry submission error:', err);

    if (err.fieldErrors) {
      setFieldErrors(err.fieldErrors);
    }

    setSubmitError(
      err.error || err.message || 'Failed to submit enquiry.'
    );

  } finally {
    console.log('[9] Submission completed');

    setSubmitting(false);
  }
}

  function renderFieldInput(field, value, onChange, errorKey) {
    const errorMsg = fieldErrors[errorKey];
    const baseInputClass = `w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border transition-colors focus:outline-none focus:ring-2 focus:ring-teal ${errorMsg ? 'border-red-600' : 'border-navy/20'}`;

    if (field.name === 'interestedCourseId') {
      return (<select id={field.name} value={value} onChange={(e) => onChange(e.target.value)} required={field.required} className={baseInputClass}>
      <option value="">{field.placeholder || 'Select a programme'}</option>
      {courses.map((course) => (<option key={course._id} value={course._id}>
        {course.title} ({course.duration})
      </option>))}
    </select>);
    }

    if (field.type === 'select') {
      return (<select id={field.name} value={value} onChange={(e) => onChange(e.target.value)} required={field.required} className={baseInputClass}>
      <option value="">{field.placeholder || 'Select an option'}</option>
      {(field.options || []).map((opt) => (<option key={opt} value={opt}>
        {opt}
      </option>))}
    </select>);
    }

    if (field.type === 'textarea') {
      return (<textarea id={field.name} rows={4} value={value} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} required={field.required} className={baseInputClass}/>);
    }

    return (<input id={field.name} type={field.type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} required={field.required} className={baseInputClass}/>);
  }

  return (<>
    <section className="bg-navy text-white py-14 sm:py-16">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
      <p className="text-sm font-semibold text-mint">Admissions</p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
      {config?.heading || 'Programme Enquiry'}
      </h1>
      <p className="text-base text-soft/80 max-w-2xl leading-relaxed">
      {config?.subheading ||
      'Complete the form below to receive detailed syllabus information and upcoming batch dates.'}
      </p>
    </div>
    </section>

    <section className="py-12 sm:py-16 bg-soft">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {loadingConfig ? (<div className="p-8 rounded-xl bg-white border border-navy/10 space-y-4 animate-pulse">
        <div className="h-6 w-48 bg-soft rounded"/>
        <div className="h-12 w-full bg-soft rounded"/>
        <div className="h-12 w-full bg-soft rounded"/>
      </div>) : configError || !config ? (<div className="p-8 rounded-xl bg-white border border-red-200 text-center space-y-3">
        <p className="text-base font-semibold text-navy">
        {configError || 'Enquiry form configuration is unavailable.'}
        </p>
      </div>) : submittedRef ? (<div className="p-8 sm:p-10 rounded-xl bg-white border border-teal/30 space-y-5">
        <div className="flex items-center gap-3 text-teal">
        <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true"/>
        <h2 className="text-2xl font-bold text-navy">
          Enquiry Submitted
        </h2>
        </div>
        <p className="text-base text-navy/80 leading-relaxed">
        {submittedRef.message}
        </p>
        <div className="p-4 rounded-lg bg-soft border border-navy/10 text-sm">
        <span className="text-navy/70">Reference ID: </span>
        <span className="font-mono font-semibold text-navy tabular-nums">
          {submittedRef.referenceId}
        </span>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
        <Link to="/courses" className="px-5 py-2.5 text-sm font-semibold text-white bg-teal hover:bg-teal-dark rounded-lg transition-colors">
          Explore Programmes
        </Link>
        <Link to="/" className="px-5 py-2.5 text-sm font-semibold text-navy bg-soft hover:bg-navy/10 rounded-lg transition-colors">
          Return Home
        </Link>
        </div>
      </div>) : (<form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10 rounded-xl bg-white border border-navy/10 space-y-8">
        {submitError && (<div role="alert" className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
          {submitError}
        </div>)}

        {/* Common Fields */}
        <div className="space-y-5">
        <h2 className="text-lg font-bold text-navy pb-2 border-b border-navy/10">
          Applicant Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {sortedCommonFields.map((field) => {
        const isFullWidth = field.type === 'textarea' ||
          field.name === 'interestedCourseId' ||
          field.name === 'currentStatus';
        return (<div key={field.name} className={isFullWidth ? 'sm:col-span-2 space-y-1.5' : 'space-y-1.5'}>
            <label htmlFor={field.name} className="block text-sm font-semibold text-navy">
              {field.label}
              {field.required && (<span className="text-red-600 ml-1" aria-hidden="true">
                *
              </span>)}
            </label>
            {renderFieldInput(field, commonValues[field.name] || '', (val) => handleCommonChange(field.name, val), field.name)}
            {fieldErrors[field.name] && (<p className="text-xs text-red-700">
              {fieldErrors[field.name]}
              </p>)}
            </div>);
      })}
        </div>
        </div>

        {/* Conditional Fields driven by Sanity */}
        {activeStatus && sortedConditionalFields.length > 0 && (<div className="space-y-5 pt-2">
          <h2 className="text-lg font-bold text-navy pb-2 border-b border-navy/10">
          {activeStatus} Background Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {sortedConditionalFields.map((field) => (<div key={field.name} className="space-y-1.5">
            <label htmlFor={`cond-${field.name}`} className="block text-sm font-semibold text-navy">
              {field.label}
              {field.required && (<span className="text-red-600 ml-1" aria-hidden="true">
                *
              </span>)}
            </label>
            <input id={`cond-${field.name}`} type={field.type} value={conditionalValues[field.name] || ''} onChange={(e) => handleConditionalChange(field.name, e.target.value)} placeholder={field.placeholder} required={field.required} className={`w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border transition-colors focus:outline-none focus:ring-2 focus:ring-teal ${fieldErrors[`conditional.${field.name}`]
            ? 'border-red-600'
            : 'border-navy/20'}`}/>
            {fieldErrors[`conditional.${field.name}`] && (<p className="text-xs text-red-700">
              {fieldErrors[`conditional.${field.name}`]}
              </p>)}
            </div>))}
          </div>
        </div>)}

        {/* Privacy Consent */}
        <div className="pt-2 space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" checked={privacyConsent} onChange={(e) => {
        setPrivacyConsent(e.target.checked);
        setFieldErrors((prev) => {
          const next = { ...prev };
          delete next.privacyConsent;
          return next;
        });
      }} className="mt-1 w-4 h-4 rounded border-navy/30 text-teal focus:ring-teal"/>
          <span className="text-sm text-navy/80 leading-relaxed">
          {config.privacyPolicyText}
          </span>
        </label>
        {fieldErrors.privacyConsent && (<p className="text-xs text-red-700">
          {fieldErrors.privacyConsent}
          </p>)}
        </div>

        <div className="pt-2">
        <button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-teal hover:bg-teal-dark disabled:opacity-60 rounded-lg transition-colors cursor-pointer">
          {submitting && (<Loader2 className="w-4 h-4 animate-spin" aria-hidden="true"/>)}
          <span>
          {submitting
        ? 'Submitting Enquiry...'
        : config.submitButtonLabel}
          </span>
        </button>
        </div>
      </form>)}
    </div>
    </section>
  </>);
}

// Next.js requires a Suspense boundary around useSearchParams().
export default function Page() {
  return (<Suspense>
    <EnquirePage />
  </Suspense>);
}
