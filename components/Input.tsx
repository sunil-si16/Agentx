// components/Input.tsx
import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  error?: string;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
}

const Input: React.FC<InputProps> = ({
  id,
  label,
  error,
  className = '',
  labelClassName = '',
  inputClassName = '',
  ...props
}) => {
  const baseInputStyles = 'block w-full px-4 py-2 bg-background border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200';
  const errorInputStyles = error ? 'border-red-500 focus:ring-red-500' : '';

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label htmlFor={id} className={`block text-sm font-medium text-text-secondary mb-1 ${labelClassName}`}>
          {label}
        </label>
      )}
      <input
        id={id}
        className={`${baseInputStyles} ${errorInputStyles} ${inputClassName}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;