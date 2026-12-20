import React, { createContext, useContext, useState } from 'react';

export const themes = {
  light: {
    statusBar: '#1B8C5E',
    headerBg: '#1B8C5E',
    bg: '#f5f5f5',
    cardBg: '#ffffff',
    text: '#1a1a1a',
    subText: '#888888',
    border: '#e8e8e8',
    divider: '#f0f0f0',
    modalBox: '#ffffff',
    closeBtn: '#f0f0f0',
    closeText: '#555555',
    inputBg: '#e8e8e8',
    inputColor: '#1a1a1a',
  },
  dark: {
    statusBar: '#121212',
    headerBg: '#1e1e1e',
    bg: '#121212',
    cardBg: '#1e1e1e',
    text: '#ffffff',
    subText: '#aaaaaa',
    border: '#2d2d2d',
    divider: '#2d2d2d',
    modalBox: '#1e1e1e',
    closeBtn: '#2c2c2c',
    closeText: '#ffffff',
    inputBg: '#2c2c2c',
    inputColor: '#ffffff',
  },
  christmasLight: {
    statusBar: '#0E4B37',
    headerBg: '#0E4B37',
    bg: '#F3F7FB',
    cardBg: '#ffffff',
    text: '#1a1a1a',
    subText: '#7A8694',
    border: '#DCE7F3',
    divider: '#EEF3F8',
    modalBox: '#ffffff',
    closeBtn: '#f0f0f0',
    closeText: '#555555',
    inputBg: '#E1ECF5',
    inputColor: '#1a1a1a',
  },
  christmasDark: {
    statusBar: '#082C21',
    headerBg: '#0B3628',
    bg: '#0E1722',
    cardBg: '#182433',
    text: '#ffffff',
    subText: '#A8B7C7',
    border: '#2A3B4F',
    divider: '#253548',
    modalBox: '#182433',
    closeBtn: '#253548',
    closeText: '#ffffff',
    inputBg: '#233346',
    inputColor: '#ffffff',
  },
};

type Theme = typeof themes.light;

type ThemeContextType = {
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  christmasMode: boolean;
  setChristmasMode: (v: boolean) => void;
  theme: Theme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [christmasMode, setChristmasMode] = useState<boolean>(true);
  const theme = christmasMode
    ? darkMode
      ? themes.christmasDark
      : themes.christmasLight
    : darkMode
      ? themes.dark
      : themes.light;

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, christmasMode, setChristmasMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
