import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile } from '../types';
import { isAuthenticated, getUserProfile, login as storageLogin, logout as storageLogout } from '../services/storage';

interface AuthContextType {
  user: UserProfile | null;
  isAuth: boolean;
  login: (token: string, profile: UserProfile) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    // Hydrate state from local storage on mount
    const hasAuth = isAuthenticated();
    setIsAuth(hasAuth);
    if (hasAuth) {
      setUser(getUserProfile());
    }
  }, []);

  const login = (token: string, profile: UserProfile) => {
    storageLogin(token, profile);
    setUser(profile);
    setIsAuth(true);
  };

  const logout = () => {
    storageLogout();
    setUser(null);
    setIsAuth(false);
    // Optional: reload to clear any in-memory sensitive data
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ user, isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};