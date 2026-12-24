import { useId, useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates an input value against common form rules and returns an error string or ''.
 */
export const validateInputValue = (value, { label = 'This field', type = 'text', required = false, minLength, maxLength } = {}) => {
  const str = typeof value === 'string' ? value : '';
  const isPassword = type === 'password';
  const isEmpty = isPassword ? str.length === 0 : str.trim().length === 0;

  if (required && isEmpty) {
    return `${label} is required.`;
  }

  if (str.length > 0) {
    if (type === 'email' && !EMAIL_REGEX.test(str.trim())) {
      return 'Please enter a valid email address.';
    }
    if (minLength !== undefined && str.length < minLength) {
      return `${label} must be at least ${minLength} characters.`;
    }
    if (maxLength !== undefined && str.length > maxLength) {
      return `${label} must be ${maxLength} characters or fewer.`;
    }
  }

  return '';
};

export function Input({
  id,
  label,
  type = 'text',
  name,
  value = '',
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  error = '',
  helper = '',
  minLength,
  maxLength,
  autoComplete,
  ariaLabel,
  ...rest
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const messageId = `${inputId}-message`;
  const [passwordVisible, setPasswordVisible] = useState(false);

  const isPassword = type === 'password';
  const effectiveType = isPassword && passwordVisible ? 'text' : type;
  const hasMessage = Boolean(error || helper);

  return (
    <div className="sun-field">
      {label ? (
        <label htmlFor={inputId} className="sun-field-label">
          {label}
          {required ? (
            <span className="sun-required-mark" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div className="sun-control-wrap">
        <input
          id={inputId}
          name={name}
          type={effectiveType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          minLength={minLength}
          maxLength={maxLength}
          autoComplete={autoComplete}
          aria-label={!label ? ariaLabel : ariaLabel}
          aria-invalid={error ? 'true' : helper ? 'false' : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={`sun-input${isPassword ? ' has-toggle' : ''}`}
          {...rest}
        />

        {isPassword ? (
          <button
            type="button"
            className="sun-password-toggle"
            aria-label={passwordVisible ? 'Hide password' : 'Show password'}
            onClick={() => setPasswordVisible((prev) => !prev)}
          >
            {passwordVisible ? 'Hide' : 'Show'}
          </button>
        ) : null}
      </div>

      {hasMessage ? (
        <p
          id={messageId}
          className={`sun-field-message ${error ? 'is-error' : 'is-helper'}`}
          role={error ? 'alert' : undefined}
          aria-live="polite"
        >
          {error || helper}
        </p>
      ) : null}
    </div>
  );
}
