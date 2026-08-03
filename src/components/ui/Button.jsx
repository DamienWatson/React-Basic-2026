// Button.jsx
import React from 'react';
import * as styles from './Button.module.scss';

export default function Button({ children }) {
  return (
    <button className={styles.primaryButton}>
      { children }
    </button>
  );
};
