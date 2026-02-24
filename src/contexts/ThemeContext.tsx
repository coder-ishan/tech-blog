'use client';

import { createContext, useContext, ReactNode } from 'react';

// Empty context - theme is now fixed in CSS
const ThemeContext = createContext<object>({});

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={{}}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
