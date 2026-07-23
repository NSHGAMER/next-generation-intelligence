import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, loading, openAuthModal } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050811] flex items-center justify-center text-sky-400">
        <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    openAuthModal('login');
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-[#050811] flex items-center justify-center p-4">
        <div className="glass-panel p-8 rounded-3xl max-w-md text-center space-y-4">
          <h2 className="text-xl font-bold text-rose-400">Access Restricted</h2>
          <p className="text-xs text-slate-300">
            Your role (<strong className="text-sky-400">{user.role}</strong>) is not authorized to access this dashboard module.
          </p>
          <a href="/dashboard" className="inline-block px-4 py-2 rounded-xl bg-sky-500 text-white font-semibold text-xs">
            Return to Authorized Dashboard
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
