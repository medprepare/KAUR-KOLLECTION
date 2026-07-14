import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  changePassword: (oldPass: string, newPass: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_PASSWORD = 'password1919';
const STORAGE_KEY = 'kaur_admin_auth';
const PASSWORD_KEY = 'kaur_admin_password';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [location, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    // Check if previously logged in
    const storedAuth = localStorage.getItem(STORAGE_KEY);
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = (password: string) => {
    const currentPassword = localStorage.getItem(PASSWORD_KEY) || DEFAULT_PASSWORD;
    
    if (password === currentPassword) {
      setIsAuthenticated(true);
      localStorage.setItem(STORAGE_KEY, 'true');
      toast({ title: "Welcome back", description: "Logged in successfully" });
      return true;
    } else {
      toast({ title: "Access Denied", description: "Incorrect password", variant: "destructive" });
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(STORAGE_KEY);
    setLocation('/admin/login');
    toast({ title: "Logged out", description: "See you next time" });
  };

  const changePassword = (oldPass: string, newPass: string) => {
    const currentPassword = localStorage.getItem(PASSWORD_KEY) || DEFAULT_PASSWORD;
    
    if (oldPass !== currentPassword) {
      toast({ title: "Error", description: "Current password is incorrect", variant: "destructive" });
      return false;
    }

    localStorage.setItem(PASSWORD_KEY, newPass);
    toast({ title: "Success", description: "Password updated successfully" });
    return true;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

export function ProtectedRoute({ component: Component }: { component: React.ComponentType<any> }) {
  const { isAuthenticated } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) return null;

  return <Component />;
}
