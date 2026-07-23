import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Sparkles,
  Home,
  Megaphone,
  Calendar as CalendarIcon,
  Clock,
  Landmark,
  Users,
  Mail,
  LogIn,
  Shield,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { user, logout, openAuthModal } = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDashboard = location.pathname.startsWith('/dashboard');

  const navLinks = [
    { name: 'Home', to: isDashboard ? '/dashboard' : '/', path: '/dashboard', hash: '#home', icon: Home },
    { name: 'Announcements', to: isDashboard ? '/dashboard/announcements' : '/#announcements', path: '/dashboard/announcements', hash: '#announcements', icon: Megaphone },
    { name: 'Calendar', to: isDashboard ? '/dashboard/calendar' : '/#calendar', path: '/dashboard/calendar', hash: '#calendar', icon: CalendarIcon },
    { name: 'Timetable', to: isDashboard ? '/dashboard/timetable' : '/#timetable', path: '/dashboard/timetable', hash: '#timetable', icon: Clock },
    { name: 'Departments', to: isDashboard ? '/dashboard/departments' : '/#departments', path: '/dashboard/departments', hash: '#departments', icon: Landmark },
    { name: 'Inter College', to: isDashboard ? '/dashboard/inter-college' : '/#achievements', path: '/dashboard/inter-college', hash: '#achievements', icon: Users },
    { name: 'Contact', to: isDashboard ? '/dashboard/contact' : '/#contact', path: '/dashboard/contact', hash: '#contact', icon: Mail },
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-300 pointer-events-none">
      {/* CAMPUSOS COMMAND DOCK v2 (FLOATING GLASS DOCK) */}
      <div
        className={`max-w-[1450px] mx-auto rounded-[32px] glass-panel border border-purple-500/30 backdrop-blur-2xl px-7 h-[95px] shadow-[0_0_50px_-10px_rgba(168,85,247,0.3)] pointer-events-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-gradient-to-b from-[#0c1020]/95 to-[#060812]/90 border-purple-400/40'
            : 'bg-gradient-to-b from-[#090d1c]/90 to-[#050712]/85'
        }`}
      >
        {/* ========================================================= */}
        {/* ZONE 1: BRAND IDENTITY (LEFT WITH VERTICAL SEPARATOR)      */}
        {/* ========================================================= */}
        <Link to="/" className="flex items-center gap-3.5 group shrink-0 border-r border-white/10 pr-6">
          <div className="w-11 h-11 rounded-2xl bg-[#080d1e] border border-sky-500/40 flex items-center justify-center text-sky-400 shadow-glow-cyan shrink-0 transition-transform group-hover:scale-105">
            <Sparkles className="w-5 h-5 text-sky-400 group-hover:text-white transition-colors animate-pulse" />
          </div>
          <div className="flex flex-col text-left overflow-hidden">
            <span className="text-xs sm:text-sm font-black tracking-tight text-white leading-tight whitespace-nowrap block truncate">
              NEXT-GENERATION
            </span>
            <span className="text-xs sm:text-sm font-black tracking-tight gradient-text leading-tight whitespace-nowrap block truncate -mt-0.5">
              INTELLIGENCE
            </span>
            <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase block -mt-0.5 opacity-80 truncate">
              CampusOS
            </span>
          </div>
        </Link>

        {/* ========================================================= */}
        {/* ZONE 2: CENTERED NAVIGATION (REACT ROUTER NAVLINK)        */}
        {/* ========================================================= */}
        <nav className="hidden xl:flex flex-1 items-center justify-center gap-7 text-slate-300 px-4">
          {navLinks.map((link, idx) => {
            const Icon = link.icon;
            const isActive = isDashboard
              ? (link.path === '/dashboard' ? location.pathname === '/dashboard' : location.pathname.startsWith(link.path))
              : (location.hash === link.hash || (idx === 0 && (!location.hash || location.hash === '#home')));

            return (
              <NavLink
                key={idx}
                to={link.to}
                className={`relative py-1 px-2.5 flex flex-col items-center group transition-all duration-200 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1 transition-colors ${isActive ? 'text-sky-400' : 'group-hover:text-sky-300'}`} />
                <span className="text-[11px] font-medium tracking-wide whitespace-nowrap">{link.name}</span>
                
                {/* Active Indicator Glowing Bar directly below label */}
                {isActive && (
                  <motion.span
                    layoutId="activeDockBar"
                    className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 rounded-full shadow-glow-cyan"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* ========================================================= */}
        {/* ZONE 3: WORKSPACE CAPSULE (RIGHT)                         */}
        {/* ========================================================= */}
        <div className="flex items-center justify-end shrink-0 text-xs font-medium pl-4">
          {user ? (
            <div className="relative">
              {/* Workspace Capsule Pill */}
              <div
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-3 px-4 py-2 rounded-full glass-panel border border-white/15 hover:border-purple-500/40 transition-all cursor-pointer group bg-[#080d1a] shadow-lg hover:scale-102"
              >
                {/* Avatar Circle with Online Dot */}
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-[#12182a] border border-white/15 flex items-center justify-center text-xs font-black text-white uppercase shadow-sm">
                    {user.name.charAt(0)}
                  </div>
                  {/* Green Online Dot */}
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#080d1a] absolute -bottom-0.5 -right-0.5 shadow-[0_0_8px_#34d399]" />
                </div>

                <div className="hidden md:flex flex-col text-left">
                  <span className="text-xs font-bold text-white leading-tight group-hover:text-sky-300 transition-colors truncate max-w-[90px]">
                    {user.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-full border border-purple-500/30 mt-0.5 inline-block text-center">
                    {user.role}
                  </span>
                </div>

                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
              </div>

              {/* User Dropdown Menu */}
              <AnimatePresence>
                {userDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-14 w-60 rounded-2xl glass-panel p-2 shadow-2xl border border-white/10 z-50 bg-[#080d1e]/95 backdrop-blur-2xl"
                  >
                    <div className="px-3 py-2.5 border-b border-white/10 mb-1">
                      <p className="text-xs font-bold text-white">{user.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[9px] font-mono font-bold uppercase border border-sky-500/30">
                        {user.role} WORKSPACE
                      </span>
                    </div>

                    <Link
                      to="/dashboard"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                    >
                      <Shield className="w-3.5 h-3.5 text-sky-400" /> Open Workspace
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors mt-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={() => openAuthModal('login')}
              className="px-5 py-2.5 rounded-full text-xs font-black text-white bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-glow-cyan flex items-center gap-2 transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5 text-white" /> Enter Campus
            </button>
          )}

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-2"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE FLOATING GLASS DRAWER MENU                         */}
      {/* ========================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="max-w-[1450px] mx-auto mt-2 rounded-[24px] glass-panel border border-white/10 p-5 space-y-3 shadow-2xl bg-[#080d1e]/95 backdrop-blur-2xl pointer-events-auto xl:hidden"
          >
            <div className="space-y-1">
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={idx}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-sky-400" />
                    <span>{link.name}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              {!user ? (
                <button
                  onClick={() => {
                    openAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-xs text-center shadow-glow-cyan"
                >
                  Enter Campus
                </button>
              ) : (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-center font-semibold text-xs"
                >
                  Sign Out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
