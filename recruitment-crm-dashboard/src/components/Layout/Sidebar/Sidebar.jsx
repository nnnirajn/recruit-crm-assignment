import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = ({ onItemClick }) => {
  const topMenuItems = [
    { icon: 'bx-home', label: 'Dashboard', active: false },
    { icon: 'bx-user', label: 'User/Profile', active: true },
    { icon: 'bx-clipboard', label: 'Clipboard/Tasks', active: false },
    { icon: 'bx-envelope', label: 'Envelope/Email', active: false },
    { icon: 'bx-building', label: 'Building/Companies', active: false },
    { icon: 'bx-briefcase', label: 'Briefcase/Jobs', active: false },
  ];

  const onLineItem = [
    { icon: 'bx-log-out', label: 'Logout', active: false },
    
  ];

  const belowLineItems = [
    { icon: 'bx-dollar-circle', label: 'Dollar/Deals', active: false },
    { icon: 'bx-message-detail', label: 'Support', active: false },
    { icon: 'bx-phone-call', label: 'Phone/Calls', active: false },
    { icon: 'bx-cog', label: 'Settings', active: false },
    { icon: 'bx-dots-horizontal-rounded', label: 'More', active: false },

    

  ];

  const handleNavClick = (item) => {
    console.log(`Clicked on ${item.label}`);
    // Call the onItemClick to close mobile sidebar
    if (onItemClick) {
      onItemClick();
    }
    // Add your navigation logic here
  };

  return (
    <aside className={styles.sidebar}>
      {/* Mobile Sidebar Header */}
      <div className={styles.mobileHeader}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <div className={styles.gridPattern}>
              <div className={styles.gridDot}></div>
              <div className={styles.gridDot}></div>
              <div className={styles.gridDot}></div>
              <div className={styles.gridDot}></div>
            </div>
          </div>
          <span className={styles.logoText}>recruit crm</span>
        </div>
      </div>
      
      {/* Navigation Items */}
      <nav className={styles.sidebarNav}>
        {topMenuItems.map((item, index) => (
          <button 
            key={index}
            onClick={() => handleNavClick(item)}
            className={`${styles.navItem} ${item.active ? styles.active : ''}`}
            type="button"
            aria-label={item.label}
            title={item.label}
          >
            <div className={styles.iconContainer}>
              <i className={`bx ${item.icon}`}></i>
            </div>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Settings Section */}
      <div className={styles.onLineSection}>
        {onLineItem.map((item, index) => (
          <button 
            key={index} 
            onClick={() => handleNavClick(item)}
            className={`${styles.navItem} ${item.active ? styles.active : ''}`}
            type="button"
            aria-label={item.label}
            title={item.label}
          >
            <div className={styles.iconContainer}>
              <i className={`bx ${item.icon}`}></i>
            </div>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Dividing Line */}
      <div className={styles.dividerLine}></div>

      {/* Bottom Section */}
      <div className={styles.belowDivider}>
        {belowLineItems.map((item, index) => (
          <button 
            key={index} 
            onClick={() => handleNavClick(item)}
            className={`${styles.navItem} ${item.active ? styles.active : ''}`}
            type="button"
            aria-label={item.label}
            title={item.label}
          >
            <div className={styles.iconContainer}>
              <i className={`bx ${item.icon}`}></i>
            </div>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className={styles.sidebarFooter}>
        {/* Three dots indicator for desktop */}
        <div className={styles.threeDots}>
          <div className={styles.dot}></div>
          <div className={styles.dot}></div>
          <div className={styles.dot}></div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;