// components/Textarea.tsx
import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label?: string;
  error?: string;
  className?: string;
  labelClassName?: string;
  textareaClassName?: string;
}

const Textarea: React.FC<TextareaProps> = ({
  id,
  label,
  error,
  className = '',
  labelClassName = '',
  textareaClassName = '',
  ...props
}) => {
  const baseTextareaStyles = 'block w-full px-4 py-2 bg-background border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 resize-y';
  const errorTextareaStyles = error ? 'border-red-500 focus:ring-red-500' : '';

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label htmlFor={id} className={`block text-sm font-medium text-text-secondary mb-1 ${labelClassName}`}>
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`${baseTextareaStyles} ${errorTextareaStyles} ${textareaClassName}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Textarea;