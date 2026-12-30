import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appConfig, DEFAULT_REDIRECTS, ROUTES } from '../../../shared-ui/config/app.config.js';
import { register } from '../../../shared-ui/services/auth.service.js';
import { Button } from '../../../shared-ui/components/Button.jsx';
import { Input, validateInputValue } from '../../../shared-ui/components/Input.jsx';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', password: '', confirm: '' });
  const [status, setStatus] = useState({ message: '', isError: false });
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    document.title = `Register — ${appConfig.appName}`;
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const nameErr = validateInputValue(name, { label: 'Full Name', required: true });
    const emailErr = validateInputValue(email, { label: 'Email Address', type: 'email', required: true });
    const passwordErr = validateInputValue(password, {
      label: 'Password',
      type: 'password',
      minLength: 8,
      required: true,
    });
    let confirmErr = validateInputValue(confirmPassword, {
      label: 'Confirm Password',
      type: 'password',
      required: true,
    });

    if (!confirmErr && password !== confirmPassword) {
      confirmErr = 'Passwords do not match.';
    }

    setErrors({ name: nameErr, email: emailErr, password: passwordErr, confirm: confirmErr });

    if (nameErr || emailErr || passwordErr || confirmErr) {
      setStatus({ message: 'Please fix the highlighted validation errors.', isError: true });
      return;
    }

    setStatus({ message: '', isError: false });
    setSubmitting(true);

    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      setStatus({ message: 'Registration successful! Redirecting to login...', isError: false });
      redirectTimerRef.current = setTimeout(() => {
        navigate(DEFAULT_REDIRECTS.AFTER_REGISTER);
      }, appConfig.registerRedirectDelayMs);
    } catch (err) {
      setStatus({ message: err.message || 'Registration failed. Please try again.', isError: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page" aria-labelledby="register-heading">
      <div className="auth-card">
        <div className="auth-header">
          <h1 id="register-heading" className="auth-title">
            Register
          </h1>
          <p className="auth-subtitle">Create your {appConfig.appName} account.</p>
        </div>

        <form id="register-form" className="auth-form" noValidate onSubmit={handleSubmit}>
          <Input
            id="register-name"
            label="Full Name"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            value={name}
            error={errors.name}
            required
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) {
                setErrors((prev) => ({
                  ...prev,
                  name: validateInputValue(e.target.value, { label: 'Full Name', required: true }),
                }));
              }
            }}
          />

          <Input
            id="register-email"
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            error={errors.email}
            required
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) {
                setErrors((prev) => ({
                  ...prev,
                  email: validateInputValue(e.target.value, {
                    label: 'Email Address',
                    type: 'email',
                    required: true,
                  }),
                }));
              }
            }}
          />

          <Input
            id="register-password"
            label="Password"
            name="password"
            type="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            minLength={8}
            value={password}
            error={errors.password}
            required
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) {
                setErrors((prev) => ({
                  ...prev,
                  password: validateInputValue(e.target.value, {
                    label: 'Password',
                    type: 'password',
                    minLength: 8,
                    required: true,
                  }),
                }));
              }
            }}
          />

          <Input
            id="register-confirm"
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            value={confirmPassword}
            error={errors.confirm}
            required
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirm) {
                setErrors((prev) => ({
                  ...prev,
                  confirm:
                    e.target.value === password
                      ? ''
                      : validateInputValue(e.target.value, {
                          label: 'Confirm Password',
                          type: 'password',
                          required: true,
                        }),
                }));
              }
            }}
          />

          <Button id="register-submit-btn" variant="primary" type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </Button>

          {status.message ? (
            <p
              id="register-status"
              className={`form-status${status.isError ? ' is-error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          ) : null}
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="auth-link">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
