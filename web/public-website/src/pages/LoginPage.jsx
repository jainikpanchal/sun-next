import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { appConfig, DEFAULT_REDIRECTS, ROUTES } from '../../../shared-ui/config/app.config.js';
import { login } from '../../../shared-ui/services/auth.service.js';
import { useAuth } from '../../../shared-ui/hooks/useAuth.js';
import { Button } from '../../../shared-ui/components/Button.jsx';
import { Input, validateInputValue } from '../../../shared-ui/components/Input.jsx';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { setUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Login — ${appConfig.appName}`;
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const nextEmailErr = validateInputValue(email, {
      label: 'Email Address',
      type: 'email',
      required: true,
    });
    const nextPasswordErr = validateInputValue(password, {
      label: 'Password',
      type: 'password',
      required: true,
    });

    setEmailError(nextEmailErr);
    setPasswordError(nextPasswordErr);

    if (nextEmailErr || nextPasswordErr) {
      setStatusMessage('Please fill in all required fields correctly.');
      return;
    }

    setStatusMessage('');
    setSubmitting(true);

    try {
      const result = await login({
        email: email.trim(),
        password,
      });

      setUser(result.user);
      navigate(DEFAULT_REDIRECTS.AFTER_LOGIN, { replace: true });
    } catch (err) {
      setStatusMessage(err.message || 'Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page" aria-labelledby="login-heading">
      <div className="auth-card">
        <div className="auth-header">
          <h1 id="login-heading" className="auth-title">
            Login
          </h1>
          <p className="auth-subtitle">Sign in to your {appConfig.appName} account.</p>
        </div>

        <form id="login-form" className="auth-form" noValidate onSubmit={handleSubmit}>
          <Input
            id="login-email"
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            error={emailError}
            required
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) {
                setEmailError(
                  validateInputValue(e.target.value, {
                    label: 'Email Address',
                    type: 'email',
                    required: true,
                  })
                );
              }
            }}
          />

          <Input
            id="login-password"
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            error={passwordError}
            required
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) {
                setPasswordError(
                  validateInputValue(e.target.value, {
                    label: 'Password',
                    type: 'password',
                    required: true,
                  })
                );
              }
            }}
          />

          <Button id="login-submit-btn" variant="primary" type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Logging in...' : 'Login'}
          </Button>

          {statusMessage ? (
            <p id="login-status" className="form-status is-error" role="status" aria-live="polite">
              {statusMessage}
            </p>
          ) : null}
        </form>

        <p className="auth-footer">
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.REGISTER} className="auth-link">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
