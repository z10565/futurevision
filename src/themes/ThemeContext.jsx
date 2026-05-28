import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext({
  theme: 'youth',
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const stored = localStorage.getItem('fv_theme');
    return stored === 'pro' ? 'pro' : 'youth';
  });

  const setTheme = (t) => {
    setThemeState(t);
    localStorage.setItem('fv_theme', t);
  };

  const toggleTheme = () => {
    setTheme(theme === 'youth' ? 'pro' : 'youth');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
