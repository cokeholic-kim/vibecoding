'use client';

import React from 'react';
import styles from './styles.module.css';

export interface PaginationProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'small' | 'medium' | 'large';
  theme?: 'light' | 'dark';
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisiblePages?: number;
  className?: string;
  disabled?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  variant = 'primary',
  size = 'small',
  theme = 'light',
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  showPrevNext = true,
  maxVisiblePages = 5,
  className,
  disabled = false
}) => {
  const getVisiblePages = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const halfVisible = Math.floor(maxVisiblePages / 2);
      let start = Math.max(1, currentPage - halfVisible);
      const end = Math.min(totalPages, start + maxVisiblePages - 1);
      
      if (end - start + 1 < maxVisiblePages) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }
      
      if (start > 1) {
        pages.push(1);
        if (start > 2) {
          pages.push('...');
        }
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (end < totalPages) {
        if (end < totalPages - 1) {
          pages.push('...');
        }
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const handlePageClick = (page: number) => {
    if (!disabled && page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const containerClasses = [
    styles.container,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    styles[`theme-${theme}`],
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');

  const visiblePages = getVisiblePages();

  return (
    <div className={containerClasses}>
      {showFirstLast && (
        <button
          className={`${styles.pageButton} ${styles.navButton}`}
          onClick={() => handlePageClick(1)}
          disabled={disabled || currentPage === 1}
          aria-label="첫 페이지"
        >
          <img 
            src={disabled || currentPage === 1 ? "/icons/leftdisabled_outline_light_m.svg" : "/icons/leftenable_outline_light_m.svg"} 
            alt="" 
            width="24" 
            height="24" 
          />
        </button>
      )}
      
      {showPrevNext && (
        <button
          className={`${styles.pageButton} ${styles.navButton}`}
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={disabled || currentPage === 1}
          aria-label="이전 페이지"
        >
          <img 
            src={disabled || currentPage === 1 ? "/icons/leftdisabled_outline_light_m.svg" : "/icons/leftenable_outline_light_m.svg"} 
            alt="" 
            width="24" 
            height="24" 
          />
        </button>
      )}

      {visiblePages.map((page, index) => (
        <React.Fragment key={index}>
          {typeof page === 'number' ? (
            <button
              className={`${styles.pageButton} ${
                page === currentPage ? styles.active : ''
              }`}
              onClick={() => handlePageClick(page)}
              disabled={disabled}
              aria-label={`페이지 ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          ) : (
            <span className={styles.ellipsis} aria-hidden="true">
              {page}
            </span>
          )}
        </React.Fragment>
      ))}

      {showPrevNext && (
        <button
          className={`${styles.pageButton} ${styles.navButton}`}
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={disabled || currentPage === totalPages}
          aria-label="다음 페이지"
        >
          <img 
            src={disabled || currentPage === totalPages ? "/icons/rightdisabled_outline_light_m.svg" : "/icons/rightenable_outline_light_m.svg"} 
            alt="" 
            width="24" 
            height="24" 
          />
        </button>
      )}

      {showFirstLast && (
        <button
          className={`${styles.pageButton} ${styles.navButton}`}
          onClick={() => handlePageClick(totalPages)}
          disabled={disabled || currentPage === totalPages}
          aria-label="마지막 페이지"
        >
          <img 
            src={disabled || currentPage === totalPages ? "/icons/rightdisabled_outline_light_m.svg" : "/icons/rightenable_outline_light_m.svg"} 
            alt="" 
            width="24" 
            height="24" 
          />
        </button>
      )}
    </div>
  );
};

export default Pagination;
