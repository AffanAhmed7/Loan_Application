import React, { forwardRef, useId, createContext, useContext } from 'react';
import ErrorMessage from './ErrorMessage';

const InputContext = createContext();

const Input = ({ children, className = '' }) => {
  const id = useId();
  return (
    <InputContext.Provider value={{ id }}>
      <div className={`flex flex-col mb-4 ${className}`}>
        {children}
      </div>
    </InputContext.Provider>
  );
};

Input.Label = ({ children, className = '', required = false, ...props }) => {
  const { id } = useContext(InputContext);
  return (
    <label htmlFor={id} className={`text-sm font-semibold mb-1 text-gray-700 ${className}`} {...props}>
      {children}
      {required && <span className="text-[var(--color-error-red)] ml-1" aria-hidden="true">*</span>}
    </label>
  );
};

Input.Field = forwardRef(({ className = '', hasError, ...props }, ref) => {
  const { id } = useContext(InputContext);
  return (
    <input
      id={id}
      ref={ref}
      aria-invalid={hasError ? 'true' : 'false'}
      aria-describedby={hasError ? `${id}-error` : `${id}-help`}
      className={`px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-blue)] transition-colors ${
        hasError ? 'border-[var(--color-error-red)]' : 'border-gray-300'
      } ${className}`}
      {...props}
    />
  );
});

Input.Field.displayName = 'Input.Field';

Input.Error = ({ error }) => {
  const { id } = useContext(InputContext);
  return <ErrorMessage error={error} id={`${id}-error`} />;
};

Input.HelpText = ({ children, className = '' }) => {
  const { id } = useContext(InputContext);
  if (!children) return null;
  return (
    <p id={`${id}-help`} className={`text-xs text-gray-500 mt-1 ${className}`}>
      {children}
    </p>
  );
};

export default Input;
