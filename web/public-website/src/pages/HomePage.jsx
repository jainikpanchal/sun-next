import { useEffect, useState } from 'react';
import { appConfig } from '../../../shared-ui/config/app.config.js';
import { Button } from '../../../shared-ui/components/Button.jsx';
import { Input, validateInputValue } from '../../../shared-ui/components/Input.jsx';
import { Table } from '../../../shared-ui/components/Table.jsx';
import { Dialog } from '../../../shared-ui/components/Dialog.jsx';

const TABLE_COLUMNS = [
  { key: 'component', label: 'Component' },
  { key: 'implementation', label: 'Implementation' },
  { key: 'styling', label: 'Styling' },
  { key: 'status', label: 'Status' },
];

const TABLE_ROWS = [
  { component: 'Header', implementation: '<Header />', styling: 'CSS3 Variables', status: 'Ready' },
  { component: 'Footer', implementation: '<Footer />', styling: 'CSS3 Variables', status: 'Ready' },
  { component: 'Button', implementation: '<Button />', styling: 'CSS3 Variables', status: 'Ready' },
  { component: 'Input', implementation: '<Input />', styling: 'CSS3 Variables', status: 'Ready' },
  { component: 'Table', implementation: '<Table />', styling: 'CSS3 Variables', status: 'Ready' },
  { component: 'Dialog', implementation: '<Dialog />', styling: 'CSS3 Variables', status: 'Ready' },
];

export function HomePage() {
  const [heroMessage, setHeroMessage] = useState('');
  const [buttonFeedback, setButtonFeedback] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [inputFeedback, setInputFeedback] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogFeedback, setDialogFeedback] = useState('');

  useEffect(() => {
    document.title = appConfig.appName;
  }, []);

  const handleDemoSubmit = (event) => {
    event.preventDefault();
    const nextNameErr = validateInputValue(name, { label: 'Full Name', required: true });
    const nextEmailErr = validateInputValue(email, { label: 'Email Address', type: 'email', required: true });
    setNameError(nextNameErr);
    setEmailError(nextEmailErr);

    if (!nextNameErr && !nextEmailErr) {
      setInputFeedback(`Valid input: ${name.trim()} (${email.trim()})`);
    } else {
      setInputFeedback('Please fix the highlighted validation errors.');
    }
  };

  return (
    <div className="home-page">
      <section className="hero container" aria-labelledby="welcome-heading">
        <span className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          Sun Next Starter
        </span>
        <h1 id="welcome-heading" className="hero-title">
          Welcome to Sun Next
        </h1>
        <p className="hero-description">Your project foundation is ready.</p>
        <div className="hero-actions">
          <Button
            id="get-started-btn"
            variant="primary"
            onClick={() => setHeroMessage('Sun Next setup is verified and ready for the next step.')}
          >
            Get Started
          </Button>
        </div>
        {heroMessage ? (
          <p id="status-message" className="status-message" role="status" aria-live="polite">
            {heroMessage}
          </p>
        ) : null}
      </section>

      <section className="demo-section container" aria-labelledby="demo-heading">
        <div className="demo-header">
          <h2 id="demo-heading" className="demo-title">
            Shared UI Components
          </h2>
          <p className="demo-subtitle">Reusable React components styled with Sun Next CSS variables.</p>
        </div>

        <div className="demo-grid">
          <article className="demo-card">
            <h3 className="demo-card-title">Buttons</h3>
            <div className="demo-row">
              <Button
                id="demo-primary-btn"
                variant="primary"
                onClick={() => setButtonFeedback('Primary button clicked.')}
              >
                Primary Action
              </Button>
              <Button
                id="demo-secondary-btn"
                variant="secondary"
                onClick={() => setButtonFeedback('Secondary button clicked.')}
              >
                Secondary
              </Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
            <p id="button-status" className="demo-feedback" role="status" aria-live="polite">
              {buttonFeedback}
            </p>
          </article>

          <article className="demo-card">
            <h3 className="demo-card-title">Inputs &amp; Validation</h3>
            <form id="demo-form" className="demo-form" noValidate onSubmit={handleDemoSubmit}>
              <Input
                id="demo-name"
                label="Full Name"
                name="fullName"
                type="text"
                placeholder="Enter your name"
                value={name}
                error={nameError}
                required
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) {
                    setNameError(validateInputValue(e.target.value, { label: 'Full Name', required: true }));
                  }
                }}
              />
              <Input
                id="demo-email"
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                error={emailError}
                required
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) {
                    setEmailError(
                      validateInputValue(e.target.value, { label: 'Email Address', type: 'email', required: true })
                    );
                  }
                }}
              />
              <div className="demo-row">
                <Button id="validate-inputs-btn" variant="primary" type="submit">
                  Validate Inputs
                </Button>
              </div>
              <p id="input-status" className="demo-feedback" role="status" aria-live="polite">
                {inputFeedback}
              </p>
            </form>
          </article>

          <article className="demo-card demo-card-wide">
            <h3 className="demo-card-title">Dynamic Table</h3>
            <Table
              caption="Sun Next Shared Components"
              columns={TABLE_COLUMNS}
              rows={TABLE_ROWS}
              emptyMessage="No components to display."
            />
          </article>

          <article className="demo-card demo-card-wide">
            <h3 className="demo-card-title">Modal Dialog</h3>
            <div className="demo-row">
              <Button id="open-dialog-btn" variant="secondary" onClick={() => setDialogOpen(true)}>
                Open Dialog
              </Button>
              <p id="dialog-status" className="demo-feedback" role="status" aria-live="polite">
                {dialogFeedback}
              </p>
            </div>
          </article>
        </div>
      </section>

      <Dialog
        isOpen={dialogOpen}
        title="Confirm Action"
        confirmText="Confirm"
        cancelText="Cancel"
        onConfirm={() => setDialogFeedback('Dialog action confirmed.')}
        onCancel={() => setDialogFeedback('Dialog action cancelled.')}
        onClose={(reason) => {
          setDialogOpen(false);
          if (reason && reason !== 'confirm' && reason !== 'cancel') {
            setDialogFeedback(`Dialog closed (${reason}).`);
          }
        }}
      >
        <p>
          This reusable Sun Next modal supports overlay dismissal, the Escape key, close button, and
          Confirm/Cancel actions.
        </p>
      </Dialog>
    </div>
  );
}
