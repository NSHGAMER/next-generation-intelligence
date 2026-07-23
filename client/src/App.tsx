import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AuthModal } from './components/auth/AuthModal';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { NovaAICore } from './components/common/NovaAICore';
import { DashboardLayout } from './components/common/DashboardLayout';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { AnnouncementsPage } from './pages/dashboard/AnnouncementsPage';
import { CalendarPage } from './pages/dashboard/CalendarPage';
import { TimetablePage } from './pages/dashboard/TimetablePage';
import { DepartmentsPage } from './pages/dashboard/DepartmentsPage';
import { InterCollegePage } from './pages/dashboard/InterCollegePage';
import { ContactPage } from './pages/dashboard/ContactPage';

const AppRoutes: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <div className="flex flex-col min-h-screen bg-[#050811] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      {/* Show Navbar on public pages; DashboardLayout renders Navbar for dashboard routes */}
      {!isDashboard && <Navbar />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* NESTED DASHBOARD REACT ROUTER ARCHITECTURE */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="timetable" element={<TimetablePage />} />
            <Route path="departments" element={<DepartmentsPage />} />
            <Route path="inter-college" element={<InterCollegePage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </main>

      {!isDashboard && <Footer />}
      <AuthModal />
      <NovaAICore />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
