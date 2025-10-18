'use client';

import React, { forwardRef } from 'react';
import styles from './styles.module.css';

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'onChange'> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  theme?: 'light' | 'dark';
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(({
  variant = 'primary',
  size = 'medium',
  theme = 'light',
  label,
  checked = false,
  onChange,
  className,
  disabled,
  ...props
}, ref) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(event.target.checked);
    }
  };

  const toggleClasses = [
    styles.toggle,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`theme-${theme}`],
    checked && styles.checked,
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    styles[`theme-${theme}`]
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <label className={styles.labelContainer}>
        <input
          ref={ref}
          type="checkbox"
          className={styles.hiddenInput}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          {...props}
        />
        <div className={toggleClasses}>
          <div className={styles.thumb}></div>
        </div>
        {label && (
          <span className={styles.label}>
            {label}
          </span>
        )}
      </label>
    </div>
  );
});

Toggle.displayName = 'Toggle';

export default Toggle;
