import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { themes } from '../../data/activities';
import './ThemeProvider.css';

const ThemeProvider = ({ children }) => {
  const { theme } = useAppContext();

  useEffect(() => {
    const currentTheme = themes.find(t => t.id === theme) || themes[0];
    const root = document.documentElement;
    
    // Update CSS custom properties based on theme
    root.style.setProperty('--theme-primary', currentTheme.primaryColor);
    root.style.setProperty('--theme-secondary', currentTheme.secondaryColor);
    
    // Add theme class to body
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    document.body.classList.add(`theme-${theme}`);
    
    // Update meta theme color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', currentTheme.primaryColor);
    }
  }, [theme]);

  return <>{children}</>;
};

export default ThemeProvider;
