export function Button({
  variant = 'primary',
  type = 'button',
  disabled = false,
  fullWidth = false,
  ariaLabel,
  className = '',
  children,
  ...rest
}) {
  const safeVariant = variant === 'secondary' ? 'secondary' : 'primary';
  const classes = [
    'sun-btn',
    `sun-btn-${safeVariant}`,
    fullWidth ? 'sun-btn-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
