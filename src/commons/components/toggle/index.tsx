'use client';

import React, { forwardRef } from 'react';
import styles from './styles.module.css';

/**
 * Toggle 컴포넌트 Props
 * Figma 디자인을 기반으로 한 완전한 variant 시스템
 */
export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'onChange'> {
  /** 컴포넌트 변형 - primary: 기본 녹색, secondary: 파란색, tertiary: 주황상 */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** 컴포넌트 크기 - Figma 디자인 기반 */
  size?: 'small' | 'medium' | 'large';
  /** 테마 - 라이트/다크 모드 */
  theme?: 'light' | 'dark';
  /** 토글 라벨 텍스트 */
  label?: string;
  /** 토글 체크 상태 */
  checked?: boolean;
  /** 체크 상태 변경 콜백 */
  onChange?: (checked: boolean) => void;
}

/**
 * Toggle 컴포넌트
 * 
 * Figma 디자인을 기반으로 한 완전한 토글 컴포넌트
 * - 기본 크기: 58x32px (medium)
 * - 없음 상태: #e4e4e4 배경
 * - 켜진 상태: #3ad84a 배경
 * - 흰색 thumb: 24x24px
 * 
 * @example
 * ```tsx
 * <Toggle 
 *   variant="primary" 
 *   size="medium" 
 *   theme="light"
 *   label="알림 설정"
 *   checked={isEnabled}
 *   onChange={setIsEnabled}
 * />
 * ```
 */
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
