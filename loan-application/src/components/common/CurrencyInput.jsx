import React, { forwardRef, useState, useEffect } from 'react';
import Input from './Input';

const CurrencyInput = forwardRef(({ label, error, helpText, required, onChange, value, ...props }, ref) => {
  const [displayValue, setDisplayValue] = useState('');

  // Format to Indian currency style
  const formatIndianNumber = (numStr) => {
    if (!numStr && numStr !== 0) return '';
    const num = numStr.toString().replace(/[^0-9]/g, '');
    if (!num) return '';
    
    let x = num;
    let lastThree = x.substring(x.length - 3);
    let otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers !== '') {
      lastThree = ',' + lastThree;
    }
    return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  };

  useEffect(() => {
    if (value !== undefined && value !== null) {
      setDisplayValue(formatIndianNumber(value));
    }
  }, [value]);

  const handleChange = (e) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setDisplayValue(formatIndianNumber(rawValue));
    
    if (onChange) {
      const numericValue = parseInt(rawValue, 10);
      // Create a synthetic event or just call onChange with numeric value 
      // depending on how react-hook-form Controller expects it. 
      // Usually RHF Controller onChange takes the raw value directly:
      onChange(isNaN(numericValue) ? '' : numericValue);
    }
  };

  return (
    <Input>
      {label && <Input.Label required={required}>{label}</Input.Label>}
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-500">₹</span>
        <Input.Field
          ref={ref}
          value={displayValue}
          onChange={handleChange}
          hasError={!!error}
          className="pl-8 w-full"
          type="text"
          inputMode="numeric"
          {...props}
        />
      </div>
      <Input.Error error={error} />
      <Input.HelpText>{helpText}</Input.HelpText>
    </Input>
  );
});

CurrencyInput.displayName = 'CurrencyInput';
export default CurrencyInput;
