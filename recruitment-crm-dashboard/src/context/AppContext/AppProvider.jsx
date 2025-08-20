import React, { useState } from 'react';
import AppContext, { useAppContext } from './AppContext';

export const AppProvider = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState({
    name: 'Phyllis Yang',
    company: 'Silicon Links Inc',
    avatar: 'PY'
  });

  const value = {
    sidebarCollapsed,
    setSidebarCollapsed,
    user,
    setUser
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export { useAppContext };