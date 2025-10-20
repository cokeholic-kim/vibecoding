import React from 'react';
import styles from './styles.module.css';

const Diaries: React.FC = () => {
  return (
    <div className={styles.container}>
      {/* Gap */}
      <div className={styles.gap}></div>
      
      {/* Search */}
      <div className={styles.search}>
        Search Area
      </div>
      
      {/* Gap */}
      <div className={styles.gap2}></div>
      
      {/* Main */}
      <div className={styles.main}>
        Main Content Area
      </div>
      
      {/* Gap */}
      <div className={styles.gap3}></div>
      
      {/* Pagination */}
      <div className={styles.pagination}>
        Pagination Area
      </div>
      
      {/* Gap */}
      <div className={styles.gap4}></div>
    </div>
  );
};

export default Diaries;
