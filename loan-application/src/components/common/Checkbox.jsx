import React, { forwardRef, useId } from 'react';
import ErrorMessage from './ErrorMessage';

const Checkbox = forwardRef(({ label, error, helpText, className = '', required = false, ...props }, ref) => {
  const id = useId();
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;
  const hasError = !!error;

  return (
    <div className={`mb-4 ${className}`}>
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id={id}
            ref={ref}
            type="checkbox"
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={hasError ? errorId : helpId}
            className={`w-4 h-4 text-[var(--color-primary-blue)] bg-gray-100 border-gray-300 rounded focus:ring-[var(--color-primary-blue)] focus:ring-2 ${
              hasError ? 'border-[var(--color-error-red)]' : ''
            }`}
            {...props}
          />
        </div>
        <div className="ml-2 text-sm">
          <label htmlFor={id} className="font-medium text-gray-700">
            {label}
            {required && <span className="text-[var(--color-error-red)] ml-1" aria-hidden="true">*</span>}
          </label>
          {helpText && <p id={helpId} className="text-xs font-normal text-gray-500 mt-1">{helpText}</p>}
        </div>
      </div>
      <ErrorMessage error={error} id={errorId} className="ml-6" />
    </div>
  );
});

Checkbox.displayName = 'Checkbox';

export default Checkbox;
