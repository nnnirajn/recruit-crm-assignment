import React, { useState } from 'react';
import styles from './Header.module.css';
import Logo from '../../../assets/images/logo.png';
import profileImg from '../../../assets/images/mainPersonProfile.png'

const Header = ({ onMenuClick, showMenuButton = false }) => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  const toggleSearch = () => {
    setIsSearchVisible(!isSearchVisible);
  };

  return (
    <header className={styles.header}>
      {/* Left Section */}
      <div className={styles.headerLeft}>
        {/* Mobile Menu Button */}
        {showMenuButton && (
          <button 
            className={styles.mobileMenuButton}
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <i className="bx bx-menu"></i>
          </button>
        )}

        {/* Search Bar - Desktop */}
        <div className={`${styles.searchBar} ${styles.desktopSearch}`}>
        
          <i 
          className="bx bx-search" 
          style={{
            fontSize: '24px',
            width: '24px',
            height: '24px',
            color: '#656E7A',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            
          }}
        ></i>

          <input 
            type="text" 
            placeholder="Search Pipedrive"
            className={styles.searchInput}
          />
        </div>

        {/* Mobile Search Toggle */}
        <button 
          className={`${styles.mobileSearchButton} ${styles.mobileOnly}`}
          onClick={toggleSearch}
          aria-label="Search"
        >
          <i className="bx bx-search"></i>
        </button>
      </div>

      {/* Center Section - Logo */}
      <div className={styles.headerCenter}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <img src={Logo} alt="Recruit CRM Logo" className={styles.logoImage} />
          </div>
          <span className={styles.logoText}>recruit crm</span>
        </div>
      </div>

      {/* Right Section */}
      <div className={styles.headerRight}>
        {/* Desktop Action Buttons */}
        <div className={styles.desktopActions}>
          <button className={`${styles.headerButton} ${styles.plusButton}`}>
            <i className="bx bx-plus"></i>
          </button>
          
          <div className={styles.verticalDivider}></div>
          
          <button className={styles.headerButton}>
            <i className="bx bx-calendar"></i>
          </button>
          
          <button className={styles.headerButton}>
            <i className="bx bx-envelope"></i>
          </button>
          
          <button className={styles.headerButton}>
            <i className="bx bx-bell"></i>
          </button>
        </div>

        {/* Mobile Action Buttons */}
        <div className={styles.mobileActions}>
          <button className={styles.headerButton}>
            <i className="bx bx-bell"></i>
          </button>
        </div>

        {/* User Profile */}
        <div className={styles.userProfile}>
          <div className={styles.userAvatar}>
            {/* PY */}
             <img
                src={profileImg}
                alt="image"
                className={styles.userAvatar}
              />
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Phyllis Yang</span>
            <span className={styles.userCompany}>Silicon Links Inc</span>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar - Expandable */}
      {isSearchVisible && (
        <div className={styles.mobileSearchOverlay}>
          <div className={styles.mobileSearchBar}>
            
            <i className="bx bx-search" ></i>
            
            
            <input 
              type="text" 
              placeholder="Search Pipedrive"
              className={styles.searchInput}
              autoFocus
            />
            <button 
              className={styles.mobileSearchClose}
              onClick={toggleSearch}
              aria-label="Close search"
            >
              <i className="bx bx-x"></i>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;