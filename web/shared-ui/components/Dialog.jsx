import { useEffect, useId, useRef } from 'react';
import { Button } from './Button.jsx';

export function Dialog({
  isOpen = false,
  title = 'Dialog',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  hideActions = false,
  onConfirm,
  onCancel,
  onClose,
  children,
}) {
  const titleId = useId();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.('escape');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="sun-dialog-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.('backdrop');
        }
      }}
    >
      <div
        className="sun-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="sun-dialog-header">
          <h2 id={titleId} className="sun-dialog-title">
            {title}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="sun-dialog-close"
            aria-label="Close dialog"
            onClick={() => onClose?.('close-button')}
          >
            &times;
          </button>
        </div>

        <div className="sun-dialog-body">{children}</div>

        {!hideActions ? (
          <div className="sun-dialog-footer">
            <Button
              variant="secondary"
              onClick={() => {
                onCancel?.();
                onClose?.('cancel');
              }}
            >
              {cancelText}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onConfirm?.();
                onClose?.('confirm');
              }}
            >
              {confirmText}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
