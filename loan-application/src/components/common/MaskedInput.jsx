import React, { forwardRef, useState } from 'react';
import Input from './Input';

const MaskedInput = forwardRef(({ label, error, helpText, required, value, onChange, onBlur, ...props }, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  const displayValue = () => {
    if (!value) return '';
    if (isFocused) return value;
    
    const strVal = value.toString();
    if (strVal.length <= 4) return strVal;
    
    return '*'.repeat(strVal.length - 4) + strVal.slice(-4);
  };

  const handleFocus = (e) => {
    setIsFocused(true);
    if (props.onFocus) props.onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  return (
    <Input>
      {label && <Input.Label required={required}>{label}</Input.Label>}
      <Input.Field
        ref={ref}
        value={displayValue()}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        hasError={!!error}
        className="w-full tracking-widest font-mono"
        {...props}
      />
      <Input.Error error={error} />
      <Input.HelpText>{helpText}</Input.HelpText>
    </Input>
  );
});

MaskedInput.displayName = 'MaskedInput';
export default MaskedInput;
