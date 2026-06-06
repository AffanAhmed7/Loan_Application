import React from 'react';

const ErrorMessage = ({ error, id, className = '' }) => {
  if (!error) return null;

  const message = typeof error === 'string' ? error : error.message;

  return (
    <div
      id={id}
      role="alert"
      aria-live="polite"
      className={`text-sm font-medium mt-1 text-[var(--color-error-red)] ${className}`}
    >
      {message}
    </div>
  );
};

export default ErrorMessage;
