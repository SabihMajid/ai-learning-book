import React from 'react';
import clsx from 'clsx';
import styles from './UrduTranslation.module.css';

const UrduTranslation = ({ children, title = "اردو ترجمہ", note = "" }) => {
  return (
    <div className={styles.urduContainer}>
      <div className={styles.urduHeader}>
        <h3 className={styles.urduTitle}>{title}</h3>
        {note && <p className={styles.note}>{note}</p>}
      </div>
      <div className={styles.urduContent}>
        {children}
      </div>
    </div>
  );
};

export default UrduTranslation;