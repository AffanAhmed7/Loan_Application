import React, { createContext, useContext, useId, forwardRef } from 'react';
import ErrorMessage from './ErrorMessage';

const RadioGroupContext = createContext();

const RadioGroup = ({ children, className = '' }) => {
  const id = useId();
  return (
    <RadioGroupContext.Provider value={{ id }}>
      <div className={`flex flex-col mb-4 ${className}`} role="radiogroup" aria-labelledby={`${id}-label`}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
};

RadioGroup.Label = ({ children, className = '', required = false, ...props }) => {
  const { id } = useContext(RadioGroupContext);
  return (
    <div id={`${id}-label`} className={`text-sm font-semibold mb-2 text-gray-700 ${className}`} {...props}>
      {children}
      {required && <span className="text-[var(--color-error-red)] ml-1" aria-hidden="true">*</span>}
    </div>
  );
};

RadioGroup.Options = ({ children, layout = 'vertical', className = '' }) => {
  const layoutClasses = layout === 'horizontal' ? 'flex flex-row space-x-6' : 'flex flex-col space-y-2';
  return (
    <div className={`${layoutClasses} ${className}`}>
      {children}
    </div>
  );
};

RadioGroup.Option = forwardRef(({ label, value, className = '', hasError, ...props }, ref) => {
  const optionId = useId();
  return (
    <div className={`flex items-center ${className}`}>
      <input
        id={optionId}
        type="radio"
        value={value}
        ref={ref}
        className={`w-4 h-4 text-[var(--color-primary-blue)] bg-gray-100 border-gray-300 focus:ring-[var(--color-primary-blue)] ${
          hasError ? 'border-[var(--color-error-red)]' : ''
        }`}
        {...props}
      />
      <label htmlFor={optionId} className="ml-2 text-sm font-medium text-gray-700 cursor-pointer">
        {label}
      </label>
    </div>
  );
});

RadioGroup.Option.displayName = 'RadioGroup.Option';

RadioGroup.Error = ({ error }) => {
  const { id } = useContext(RadioGroupContext);
  return <ErrorMessage error={error} id={`${id}-error`} />;
};

export default RadioGroup;
