import { createContext, useContext, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(localStorage.getItem('app-theme-mode') || 'light');
  const [primaryColor, setPrimaryColorState] = useState(
    localStorage.getItem('app-primary-color') || '#1677ff',
  );

  const value = useMemo(
    () => ({
      mode,
      primaryColor,
      setMode(nextMode) {
        localStorage.setItem('app-theme-mode', nextMode);
        setModeState(nextMode);
      },
      setPrimaryColor(nextColor) {
        localStorage.setItem('app-primary-color', nextColor);
        setPrimaryColorState(nextColor);
      },
    }),
    [mode, primaryColor],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
  return useContext(ThemeContext);
}
