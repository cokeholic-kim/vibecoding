import React from 'react';
import styles from './styles.module.css';

export interface CommonLayoutProps {
  children: React.ReactNode;
}

export const CommonLayout: React.FC<CommonLayoutProps> = ({ children }) => {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={`${styles.headerContent} typography-body-medium`}>
          Header Area
        </div>
      </header>

      {/* Gap after header */}
      <div className={styles.gap}></div>

      {/* Banner */}
      <section className={styles.banner}>
        <div className={`${styles.bannerContent} typography-heading-h3`}>
          Banner Area
        </div>
      </section>

      {/* Gap after banner */}
      <div className={styles.gap}></div>

      {/* Navigation */}
      <nav className={styles.navigation}>
        <div className={`${styles.navigationContent} typography-body-small`}>
          Navigation Area
        </div>
      </nav>

      {/* Main Content (children) */}
      <main className={styles.main}>
        {children}
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={`${styles.footerContent} typography-caption-large`}>
          Footer Area
        </div>
      </footer>
    </div>
  );
};

export default CommonLayout;
