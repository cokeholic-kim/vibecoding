"use client";

import React from 'react';
import styles from './styles.module.css';
import { useLinkRouting } from './hooks/index.link.routing.hook';

export interface CommonLayoutProps {
  children: React.ReactNode;
}

export const CommonLayout: React.FC<CommonLayoutProps> = ({ children }) => {
  const {
    handleLogoClick,
    handleDiariesTabClick,
    handlePicturesTabClick,
    getDiariesTabClass,
    getPicturesTabClass,
    getDiariesTabTextClass,
    getPicturesTabTextClass,
  } = useLinkRouting();

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header} data-testid="layout-header">
        <div className={styles.headerContent}>
          <div 
            className={styles.logo} 
            onClick={handleLogoClick}
            data-testid="header-logo"
          >
            <span className={styles.logoText}>민지의 다이어리</span>
          </div>
        </div>
      </header>

      {/* Gap after header */}
      <div className={styles.gap}></div>

      {/* Banner */}
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          {/* Banner background image area */}
        </div>
      </section>

      {/* Gap after banner */}
      <div className={styles.gap}></div>

      {/* Navigation */}
      <nav className={styles.navigation} data-testid="layout-navigation">
        <div className={styles.navigationContent}>
          <div 
            className={`${styles.tab} ${getDiariesTabClass() ? styles.tabActive : ''}`}
            onClick={handleDiariesTabClick}
            data-testid="nav-tab-diaries"
          >
            <span 
              className={`${styles[getDiariesTabTextClass()]} typography-heading-h6`}
              data-testid="nav-tab-diaries-text"
            >
              일기보관함
            </span>
          </div>
          <div 
            className={`${styles.tab} ${getPicturesTabClass() ? styles.tabActive : ''}`}
            onClick={handlePicturesTabClick}
            data-testid="nav-tab-pictures"
          >
            <span 
              className={`${styles[getPicturesTabTextClass()]} typography-heading-h6`}
              data-testid="nav-tab-pictures-text"
            >
              사진보관함
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content (children) */}
      <main className={styles.main}>
        {children}
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerInfo}>
            <h3 className={styles.footerTitle}>민지의 다이어리</h3>
            <p className={styles.footerRepresentative}>대표 : {'{name}'}</p>
            <p className={styles.footerCopyright}>Copyright © 2024. {'{name}'} Co., Ltd.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CommonLayout;
