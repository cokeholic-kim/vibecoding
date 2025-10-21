'use client';

import React, { useState, forwardRef } from 'react';
import styles from './styles.module.css';

export interface SearchBarProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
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

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(({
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
  placeholder = '검색어를 입력해 주세요.',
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
            aria-label="검색"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
                fill="currentColor"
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
            aria-label="검색어 지우기"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
                fill="currentColor"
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

SearchBar.displayName = 'SearchBar';

export default SearchBar;
