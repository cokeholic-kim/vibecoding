'use client';

import React, { forwardRef } from 'react';
import styles from './styles.module.css';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Input variant style */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** Input size */
  size?: 'small' | 'medium' | 'large';
  /** Theme mode */
  theme?: 'light' | 'dark';
  /** Input label text */
  label?: string;
  /** Error message to display */
  error?: string;
  /** Helper text to display when no error */
  helperText?: string;
  /** Unique identifier for the input */
  id?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  variant = 'primary',
  size = 'medium',
  theme = 'light',
  label,
  error,
  helperText,
  className,
  disabled,
  id,
  ...props
}, ref) => {
  const inputClasses = [
    styles.input,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`theme-${theme}`],
    error && styles.error,
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    styles[`theme-${theme}`]
  ].filter(Boolean).join(' ');

  // Generate unique ID if not provided
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={containerClasses}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={inputClasses}
        disabled={disabled}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={
          error ? `${inputId}-error` : 
          helperText ? `${inputId}-helper` : undefined
        }
        {...props}
      />
      {error && (
        <span 
          id={`${inputId}-error`}
          className={styles.errorText}
          role="alert"
        >
          {error}
        </span>
      )}
      {helperText && !error && (
        <span 
          id={`${inputId}-helper`}
          className={styles.helperText}
        >
          {helperText}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
