import React, { createContext, useContext, useMemo, useState } from 'react';

type AppContextValue = {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

type Props = {
  children: React.ReactNode;
};

export function AppProvider({ children }: Props) {
  const [isAuthenticated, setAuthenticated] = useState(false);

  const value = useMemo(
    () => ({
      isAuthenticated,
      login: () => setAuthenticated(true),
      logout: () => setAuthenticated(false)
    }),
    [isAuthenticated]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }

  return context;
}
