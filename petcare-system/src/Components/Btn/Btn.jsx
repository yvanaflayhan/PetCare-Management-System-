import React from 'react';
import styles from './Btn.module.css';

function Btn({
  children,
  onClick,
  type = 'button',
  variant = '',
  className = '',
  disabled = false
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${styles.btn}
        ${variant ? styles[variant] : ''}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Btn;