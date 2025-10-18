'use client';

import React, { useState, forwardRef } from 'react';
import styles from './styles.module.css';

export interface SearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  theme?: 'light' | 'dark';
  label?: string;
  error?: string;
  helperText?: string;
  showSearchIcon?: boolean;
  showClearButton?: boolean;
  onSearch?: (value: string) => void;
  onClear?: () => void;
  onChange?: (value: string) => void;
}

export const Search = forwardRef<HTMLInputElement, SearchProps>(({
  variant = 'primary',
  size = 'medium',
  theme = 'light',
  label,
  error,
  helperText,
  showSearchIcon = true,
  showClearButton = true,
  onSearch,
  onClear,
  onChange,
  className,
  disabled,
  value,
  placeholder = '검색어를 입력하세요',
  ...props
}, ref) => {
  const [inputValue, setInputValue] = useState<string>(String(value || ''));

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && onSearch) {
      onSearch(inputValue);
    }
    if (props.onKeyDown) {
      props.onKeyDown(event);
    }
  };

  const handleSearchClick = () => {
    if (onSearch && !disabled) {
      onSearch(inputValue);
    }
  };

  const handleClearClick = () => {
    setInputValue('');
    if (onChange) {
      onChange('');
    }
    if (onClear) {
      onClear();
    }
  };

  const inputClasses = [
    styles.input,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`theme-${theme}`],
    showSearchIcon && styles.withSearchIcon,
    showClearButton && inputValue && styles.withClearButton,
    error && styles.error,
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    styles[`theme-${theme}`]
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.inputWrapper}>
        {showSearchIcon && (
          <button
            type="button"
            className={styles.searchIcon}
            onClick={handleSearchClick}
            disabled={disabled}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M7.333 12.667A5.333 5.333 0 1 0 7.333 2a5.333 5.333 0 0 0 0 10.667ZM14 14l-2.9-2.9"
                stroke="currentColor"
                strokeWidth="1.33"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
        <input
          ref={ref}
          className={inputClasses}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          {...props}
        />
        {showClearButton && inputValue && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClearClick}
            disabled={disabled}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M12 4L4 12M4 4l8 8"
                stroke="currentColor"
                strokeWidth="1.33"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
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

Search.displayName = 'Search';

export default Search;
