import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AdminUser, AuditLog } from '../types';
import { api } from '../api/apiClient';

interface AuthContextType {
  user: AdminUser | null;
  loginStep: 'email' | 'otp';
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  verifyOtp: (otp: string) => boolean;
  logout: () => void;
  resetLogin: () => void;
  logAction: (action: string, details: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loginStep, setLoginStep] = useState<'email' | 'otp'>('email');
  const [pendingEmail, setPendingEmail] = useState('');

  const logAction = (action: string, details: string) => {
    const log: AuditLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      userEmail: user?.email || pendingEmail || 'system',
      action,
      details,
      ipAddress: '192.168.1.1', // Mock IP
      userAgent: navigator.userAgent
    };
    api.addLog(log);
  };

  const login = (email: string, pass: string) => {
    // Hardcoded check
    if (email === 'naresh.g@nxtgenait.com' && pass === 'admin123') {
      setPendingEmail(email);
      setLoginStep('otp');
      // In real world, trigger API to send OTP here
      return true;
    }
    return false;
  };

  const verifyOtp = (otp: string) => {
    if (otp === '123456') { // Mock OTP updated to 6 digits
      const newUser: AdminUser = {
        email: pendingEmail,
        name: 'Naresh G',
        role: 'admin'
      };
      setUser(newUser);
      setLoginStep('email'); // Reset for next time
      logAction('LOGIN', 'User logged in successfully');
      return true;
    }
    return false;
  };

  const logout = () => {
    if (user) logAction('LOGOUT', 'User logged out');
    setUser(null);
    setPendingEmail('');
  };

  const resetLogin = () => {
    setLoginStep('email');
    setPendingEmail('');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loginStep, 
      isAuthenticated: !!user, 
      login, 
      verifyOtp, 
      logout,
      resetLogin,
      logAction 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};