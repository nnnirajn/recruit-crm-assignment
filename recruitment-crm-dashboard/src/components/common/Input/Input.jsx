// src/components/common/Input/Input.jsx
import React from 'react';
import styles from './Input.module.css';

const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  onBlur,
  placeholder, 
  required = false, 
  error, 
  className = '',
  disabled = false,
  name,
  ...props 
}) => {
  const hasError = error && error.trim() !== '';
  
  return (
    <div className={`${styles.inputWrapper} ${className}`}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        className={`${styles.input} ${hasError ? styles.inputError : ''} ${disabled ? styles.inputDisabled : ''}`}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${name}-error` : undefined}
        {...props}
      />
      {hasError && (
        <span 
          id={`${name}-error`}
          className={styles.errorText}
          role="alert"
          aria-live="polite"
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;