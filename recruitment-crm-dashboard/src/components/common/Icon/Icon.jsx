import React from 'react';
import styles from './Icon.module.css';

const Icon = ({ name, size = 16, className = '', style = {}, ...props }) => {
  const iconClass = `bx ${name} ${styles.icon} ${className}`;
  
  const iconStyle = {
    fontSize: `${size}px`,
    ...style
  };

  return (
    <i 
      className={iconClass} 
      style={iconStyle}
      {...props}
    />
  );
};

export default Icon;