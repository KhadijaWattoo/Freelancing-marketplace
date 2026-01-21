import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AuthUser, LoginCredentials, RegisterData } from '@/types';
import axios from 'axios';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials & { role: string }) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ===== LOGIN FUNCTION =====
  const login = useCallback(async (credentials: LoginCredentials & { role: string }) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: credentials.email,
        password: credentials.password,
        role: credentials.role, // user/freelancer/admin
      });

      setUser(res.data.user); // backend se user object
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ===== REGISTER FUNCTION =====
  const register = useCallback(async (data: RegisterData) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        role: data.role, // user/freelancer
      });

      setUser(res.data.user); // backend se user object
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ===== LOGOUT FUNCTION =====
  const logout = useCallback(() => {
    setUser(null);
    setError(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ===== HOOK TO USE CONTEXT =====
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
