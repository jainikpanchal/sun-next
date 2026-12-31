import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { appConfig, ROUTES } from '../../../shared-ui/config/app.config.js';
import { submitEnquiry } from '../../../shared-ui/services/public.service.js';
import { Button } from '../../../shared-ui/components/Button.jsx';
import { Input, validateInputValue } from '../../../shared-ui/components/Input.jsx';

const SERVICE_OPTIONS = [
  { value: 'solar-panels', label: 'Solar Panels' },
  { value: 'solar-batteries', label: 'Solar Batteries' },
  { value: 'smart-air-conditioning', label: 'Smart Air-Conditioning' },
  { value: 'hot-water', label: 'Hot Water' },
  { value: 'led', label: 'LED' },
];

const PROPERTY_TYPE_OPTIONS = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
];

const PHONE_REGEX = /^[0-9+\-()\s]{6,30}$/;
const POSTCODE_REGEX = /^[A-Za-z0-9\-\s]{3,12}$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  propertyType: '',
  postcode: '',
  notes: '',
};

const INITIAL_ERRORS = {
  name: '',
  email: '',
  phone: '',
  service: '',
  propertyType: '',
  postcode: '',
  notes: '',
};

const validateField = (field, value) => {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (field) {
    case 'name':
      return validateInputValue(value, {
        label: 'Full Name',
        required: true,
        minLength: 2,
        maxLength: 80,
      });
    case 'email':
      return validateInputValue(value, {
        label: 'Email Address',
        type: 'email',
        required: true,
      });
    case 'phone': {
      const baseErr = validateInputValue(value, {
        label: 'Phone Number',
        required: true,
        minLength: 6,
        maxLength: 30,
      });
      if (baseErr) {
        return baseErr;
      }
      if (!PHONE_REGEX.test(trimmed)) {
        return 'Please enter a valid phone number.';
      }
      return '';
    }
    case 'service':
      if (!trimmed || !SERVICE_OPTIONS.some((opt) => opt.value === trimmed)) {
        return 'Please select a service.';
      }
      return '';
    case 'propertyType':
      if (!trimmed || !PROPERTY_TYPE_OPTIONS.some((opt) => opt.value === trimmed)) {
        return 'Please select a property type.';
      }
      return '';
    case 'postcode': {
      const baseErr = validateInputValue(value, {
        label: 'Postcode',
        required: true,
        minLength: 3,
        maxLength: 12,
      });
      if (baseErr) {
        return baseErr;
      }
      if (!POSTCODE_REGEX.test(trimmed)) {
        return 'Please enter a valid postcode.';
      }
      return '';
    }
    case 'notes':
      return value.length > 1000
        ? 'Additional Information must be 1000 characters or fewer.'
        : '';
    default:
      return '';
  }
};

export function CheckEligibilityPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [status, setStatus] = useState({ message: '', isError: false });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = `Check Eligibility — ${appConfig.appName}`;
  }, []);

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setForm((prev) => ({ ...prev, [field]: nextValue }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, nextValue),
      }));
    }
  };

  const handleFieldBlur = (field) => () => {
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, form[field]),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const nextErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      phone: validateField('phone', form.phone),
      service: validateField('service', form.service),
      propertyType: validateField('propertyType', form.propertyType),
      postcode: validateField('postcode', form.postcode),
      notes: validateField('notes', form.notes),
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus({
        message: 'Please fix the highlighted errors before submitting your enquiry.',
        isError: true,
      });
      return;
    }

    setStatus({ message: '', isError: false });
    setSubmitting(true);

    try {
      await submitEnquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        propertyType: form.propertyType,
        eligibilityInfo: {
          postcode: form.postcode.trim(),
        },
        notes: form.notes.trim(),
      });

      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);
      setStatus({
        message:
          'Thank you. Your enquiry has been submitted for further review. This submission does not confirm eligibility.',
        isError: false,
      });
    } catch (err) {
      setStatus({
        message: err.message || 'Unable to submit your enquiry right now. Please try again.',
        isError: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="eligibility-page container" aria-labelledby="check-eligibility-heading">
      <div className="eligibility-card">
        <div className="eligibility-header">
          <span className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            Enquiry
          </span>
          <h1 id="check-eligibility-heading" className="service-title">
            Check Eligibility
          </h1>
          <p className="service-summary">
            Submit your details below and our team can review your enquiry. Submitting this form
            does not determine or guarantee rebate eligibility.
          </p>
        </div>

        <form id="check-eligibility-form" className="eligibility-form" noValidate onSubmit={handleSubmit}>
          <div className="eligibility-grid">
            <Input
              id="enquiry-name"
              label="Full Name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              value={form.name}
              error={errors.name}
              required
              onChange={handleFieldChange('name')}
              onBlur={handleFieldBlur('name')}
            />

            <Input
              id="enquiry-email"
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              error={errors.email}
              required
              onChange={handleFieldChange('email')}
              onBlur={handleFieldBlur('email')}
            />

            <Input
              id="enquiry-phone"
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="e.g. 0412 345 678"
              autoComplete="tel"
              value={form.phone}
              error={errors.phone}
              required
              onChange={handleFieldChange('phone')}
              onBlur={handleFieldBlur('phone')}
            />

            <Input
              id="enquiry-postcode"
              label="Postcode"
              name="postcode"
              type="text"
              placeholder="e.g. 3000"
              autoComplete="postal-code"
              value={form.postcode}
              error={errors.postcode}
              required
              onChange={handleFieldChange('postcode')}
              onBlur={handleFieldBlur('postcode')}
            />

            <div className="sun-field">
              <label htmlFor="enquiry-service" className="sun-field-label">
                Service Interested In
                <span className="sun-required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={form.service}
                required
                aria-invalid={errors.service ? 'true' : undefined}
                aria-describedby={errors.service ? 'enquiry-service-message' : undefined}
                className="sun-input sun-select"
                onChange={handleFieldChange('service')}
                onBlur={handleFieldBlur('service')}
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.service ? (
                <p id="enquiry-service-message" className="sun-field-message is-error" role="alert">
                  {errors.service}
                </p>
              ) : null}
            </div>

            <div className="sun-field">
              <label htmlFor="enquiry-property-type" className="sun-field-label">
                Property Type
                <span className="sun-required-mark" aria-hidden="true">
                  *
                </span>
              </label>
              <select
                id="enquiry-property-type"
                name="propertyType"
                value={form.propertyType}
                required
                aria-invalid={errors.propertyType ? 'true' : undefined}
                aria-describedby={
                  errors.propertyType ? 'enquiry-property-type-message' : undefined
                }
                className="sun-input sun-select"
                onChange={handleFieldChange('propertyType')}
                onBlur={handleFieldBlur('propertyType')}
              >
                <option value="">Select property type</option>
                {PROPERTY_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.propertyType ? (
                <p
                  id="enquiry-property-type-message"
                  className="sun-field-message is-error"
                  role="alert"
                >
                  {errors.propertyType}
                </p>
              ) : null}
            </div>
          </div>

          <div className="sun-field">
            <label htmlFor="enquiry-notes" className="sun-field-label">
              Additional Information (optional)
            </label>
            <textarea
              id="enquiry-notes"
              name="notes"
              rows={4}
              maxLength={1000}
              placeholder="Share any helpful details about your enquiry"
              value={form.notes}
              aria-invalid={errors.notes ? 'true' : undefined}
              aria-describedby={errors.notes ? 'enquiry-notes-message' : undefined}
              className="sun-input sun-textarea"
              onChange={handleFieldChange('notes')}
              onBlur={handleFieldBlur('notes')}
            />
            {errors.notes ? (
              <p id="enquiry-notes-message" className="sun-field-message is-error" role="alert">
                {errors.notes}
              </p>
            ) : null}
          </div>

          <div className="eligibility-actions">
            <Button
              id="eligibility-submit-btn"
              variant="primary"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
            </Button>
            <Link to={ROUTES.REBATES}>
              <Button variant="secondary">View Rebate &amp; Eligibility</Button>
            </Link>
          </div>

          {status.message ? (
            <p
              id="eligibility-status"
              className={`form-status${status.isError ? ' is-error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
