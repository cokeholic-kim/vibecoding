import React from 'react';
import styles from './styles.module.css';

const DiariesNew: React.FC = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        Header
      </div>
      <div className={styles.gap}></div>
      <div className={styles.emotionBox}>
        Emotion Box
      </div>
      <div className={styles.gap}></div>
      <div className={styles.inputTitle}>
        Input Title
      </div>
      <div className={styles.gapSmall}></div>
      <div className={styles.inputContent}>
        Input Content
      </div>
      <div className={styles.gap}></div>
      <div className={styles.footer}>
        Footer
      </div>
    </div>
  );
};

export default DiariesNew;
