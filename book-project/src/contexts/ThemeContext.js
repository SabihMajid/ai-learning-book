import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentMode, setCurrentMode] = useState('student');

  useEffect(() => {
    // Apply mode class to body when mode changes
    document.body.className = ''; // Clear existing classes
    document.body.classList.add(`mode-${currentMode}`);
  }, [currentMode]);

  const toggleMode = (mode) => {
    setCurrentMode(mode);
  };

  return (
    <ThemeContext.Provider value={{ currentMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
};