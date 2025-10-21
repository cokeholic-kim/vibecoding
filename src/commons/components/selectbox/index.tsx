'use client';

import React, { useState, useRef, useEffect, forwardRef } from 'react';
import styles from './styles.module.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  theme?: 'light' | 'dark';
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export const Selectbox = forwardRef<HTMLDivElement, SelectboxProps>(({
  variant = 'primary',
  size = 'medium',
  theme = 'light',
  options,
  value,
  placeholder = '선택하세요',
  label,
  error,
  helperText,
  disabled = false,
  onChange,
  className,
  ...props
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || '');
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(option => option.value === selectedValue);

  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleOptionClick = (optionValue: string) => {
    if (!disabled) {
      setSelectedValue(optionValue);
      setIsOpen(false);
      if (onChange) {
        onChange(optionValue);
      }
    }
  };

  const selectClasses = [
    styles.select,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`theme-${theme}`],
    isOpen && styles.open,
    error && styles.error,
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    styles[`theme-${theme}`]
  ].filter(Boolean).join(' ');

  const dropdownClasses = [
    styles.dropdown,
    styles[`theme-${theme}`],
    styles[`size-${size}`]
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses} ref={ref} {...props}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.selectWrapper} ref={selectRef}>
        <div className={selectClasses} onClick={handleToggle}>
          <span className={styles.selectedText}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <div className={styles.arrow}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 10L12 15L17 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        {isOpen && (
          <div className={dropdownClasses}>
            {options.map((option) => (
              <div
                key={option.value}
                className={`${styles.option} ${
                  option.value === selectedValue ? styles.selected : ''
                } ${option.disabled ? styles.optionDisabled : ''}`}
                onClick={() => !option.disabled && handleOptionClick(option.value)}
              >
                <span>{option.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {error && (
        <span className={styles.errorText}>
          {error}
        </span>
      )}
      {helperText && !error && (
        <span className={styles.helperText}>
          {helperText}
        </span>
      )}
    </div>
  );
});

Selectbox.displayName = 'Selectbox';

export default Selectbox;
