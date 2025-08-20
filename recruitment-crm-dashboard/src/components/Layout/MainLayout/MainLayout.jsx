import React, { useState, useEffect } from 'react';
import styles from './MainLayout.module.css';
import { Header, Sidebar } from '../';

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 769;
      setIsMobile(mobile);
      // Close sidebar on desktop
      if (!mobile) {
        setIsSidebarOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className={styles.mainLayout}>
      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div 
          className={styles.overlay} 
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}
      
      {/* Sidebar */}
      <div className={`${styles.sidebarContainer} ${isMobile && isSidebarOpen ? styles.sidebarOpen : ''}`}>
        <Sidebar onItemClick={closeSidebar} />
      </div>
      
      {/* Main Content */}
      <div className={styles.contentWrapper}>
        <Header 
          onMenuClick={toggleSidebar} 
          showMenuButton={isMobile}
        />
        <main className={styles.mainContent}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;