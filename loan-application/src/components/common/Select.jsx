import React, { forwardRef, useId, createContext, useContext } from 'react';
import ErrorMessage from './ErrorMessage';

const SelectContext = createContext();

const Select = ({ children, className = '' }) => {
  const id = useId();
  return (
    <SelectContext.Provider value={{ id }}>
      <div className={`flex flex-col mb-4 ${className}`}>
        {children}
      </div>
    </SelectContext.Provider>
  );
};

Select.Label = ({ children, className = '', required = false, ...props }) => {
  const { id } = useContext(SelectContext);
  return (
    <label htmlFor={id} className={`text-sm font-semibold mb-1 text-gray-700 ${className}`} {...props}>
      {children}
      {required && <span className="text-[var(--color-error-red)] ml-1" aria-hidden="true">*</span>}
    </label>
  );
};

Select.Field = forwardRef(({ className = '', hasError, children, ...props }, ref) => {
  const { id } = useContext(SelectContext);
  return (
    <select
      id={id}
      ref={ref}
      aria-invalid={hasError ? 'true' : 'false'}
      aria-describedby={hasError ? `${id}-error` : `${id}-help`}
      className={`px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-blue)] transition-colors bg-white ${
        hasError ? 'border-[var(--color-error-red)]' : 'border-gray-300'
      } ${className}`}
      {...props}
    >
      {children}
    </select>
  );
});

Select.Field.displayName = 'Select.Field';

Select.Error = ({ error }) => {
  const { id } = useContext(SelectContext);
  return <ErrorMessage error={error} id={`${id}-error`} />;
};

Select.HelpText = ({ children, className = '' }) => {
  const { id } = useContext(SelectContext);
  if (!children) return null;
  return (
    <p id={`${id}-help`} className={`text-xs text-gray-500 mt-1 ${className}`}>
      {children}
    </p>
  );
};

export default Select;
