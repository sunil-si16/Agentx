// context/ThemeContext.tsx
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { ThemeColor } from '../types';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  resetTheme: () => void;
  applyThemeSettings: (settings: { primaryColor: string; theme: 'light' | 'dark' }) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

const DEFAULT_PRIMARY_COLOR = '#8B5CF6'; // Tailwind purple-500
const DEFAULT_THEME = 'dark';

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'light' | 'dark') || DEFAULT_THEME;
    }
    return DEFAULT_THEME;
  });

  const [primaryColor, setPrimaryColor] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('primaryColor') || DEFAULT_PRIMARY_COLOR;
    }
    return DEFAULT_PRIMARY_COLOR;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.setProperty(ThemeColor.Background, '#0F172A'); // slate-900
      root.style.setProperty(ThemeColor.Text, '#F8FAFC');      // slate-50
      root.style.setProperty(ThemeColor.TextSecondary, '#94A3B8'); // slate-400
      root.style.setProperty(ThemeColor.Secondary, '#1E293B');   // slate-800
      root.style.setProperty(ThemeColor.Accent, '#2DD4BF');      // teal-400
    } else {
      root.classList.remove('dark');
      root.style.setProperty(ThemeColor.Background, '#FFFFFF');  // white
      root.style.setProperty(ThemeColor.Text, '#1E293B');       // slate-800
      root.style.setProperty(ThemeColor.TextSecondary, '#475569'); // slate-600
      root.style.setProperty(ThemeColor.Secondary, '#F1F5F9');    // slate-100
      root.style.setProperty(ThemeColor.Accent, '#0D9488');       // teal-600
    }
    root.style.setProperty(ThemeColor.Primary, primaryColor);

    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme);
      localStorage.setItem('primaryColor', primaryColor);
    }
  }, [theme, primaryColor]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const resetTheme = () => {
    setTheme(DEFAULT_THEME);
    setPrimaryColor(DEFAULT_PRIMARY_COLOR);
  };

  const applyThemeSettings = (settings: { primaryColor: string; theme: 'light' | 'dark' }) => {
    setPrimaryColor(settings.primaryColor);
    setTheme(settings.theme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, primaryColor, setPrimaryColor, resetTheme, applyThemeSettings }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
