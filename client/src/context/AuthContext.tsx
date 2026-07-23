import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { User, StudentSignupPayload, TeacherSignupPayload } from '../types';

export type AuthModalMode = 'login' | 'student-signup' | 'teacher-signup' | 'otp' | 'forgot-password' | null;

interface AuthContextType {
  user: User | null;
  loading: boolean;
  authModalMode: AuthModalMode;
  pendingEmail: string;
  openAuthModal: (mode: AuthModalMode, email?: string) => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<any>;
  registerStudent: (data: StudentSignupPayload) => Promise<any>;
  registerTeacher: (data: TeacherSignupPayload) => Promise<any>;
  verifyOTP: (otp: string) => Promise<any>;
  forgotPassword: (email: string) => Promise<any>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>(null);
  const [pendingEmail, setPendingEmail] = useState<string>('');

  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
      } catch (error) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, []);

  const openAuthModal = (mode: AuthModalMode, email?: string) => {
    setAuthModalMode(mode);
    if (email) setPendingEmail(email);
  };

  const closeAuthModal = () => {
    setAuthModalMode(null);
  };

  const login = async (email: string, password: string) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.accessToken) {
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      setUser(res.data.user);
      closeAuthModal();
    }
    return res.data;
  };

  const registerStudent = async (data: StudentSignupPayload) => {
    const res = await api.post('/auth/register-student', data);
    setPendingEmail(data.email);
    openAuthModal('otp', data.email);
    return res.data;
  };

  const registerTeacher = async (data: TeacherSignupPayload) => {
    const res = await api.post('/auth/register-teacher', data);
    setPendingEmail(data.email);
    openAuthModal('otp', data.email);
    return res.data;
  };

  const verifyOTP = async (otp: string) => {
    const res = await api.post('/auth/verify-otp', { email: pendingEmail, otp });
    if (res.data.accessToken) {
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      setUser(res.data.user);
      closeAuthModal();
    }
    return res.data;
  };

  const forgotPassword = async (email: string) => {
    const res = await api.post('/auth/forgot-password', { email });
    setPendingEmail(email);
    openAuthModal('otp', email);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authModalMode,
        pendingEmail,
        openAuthModal,
        closeAuthModal,
        login,
        registerStudent,
        registerTeacher,
        verifyOTP,
        forgotPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
