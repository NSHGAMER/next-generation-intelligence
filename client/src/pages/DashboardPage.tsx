import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Shield,
  Users,
  BookOpen,
  Calendar,
  Bell,
  Clock,
  Sparkles,
  Award,
  Settings,
  LogOut,
  ChevronRight,
  TrendingUp,
  Key,
  ExternalLink,
  Cpu,
  Radio,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live real-time clock updating every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!user) return null;

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className="min-h-screen bg-[#030509] text-slate-100 p-4 sm:p-6 lg:p-10 aurora-bg bg-grid-pattern pt-36 sm:pt-40">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* ========================================================= */}
        {/* SECTION 2: WORKSPACE HERO (CAMPUSOS OS LANDING SECTION)   */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 relative overflow-hidden bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 shadow-2xl space-y-8"
        >
          {/* Ambient Top Lighting */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Telemetry Bar: Live Clock & System Operational Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>ALL SYSTEMS OPERATIONAL</span>
              </div>
              <span className="text-xs text-slate-400 font-mono hidden md:inline">
                CampusOS Core v2.4 • 60FPS
              </span>
            </div>

            {/* Live Clock & Date */}
            <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
              <span className="text-slate-400">{formattedDate}</span>
              <span className="text-slate-600">•</span>
              <span className="text-sky-400 font-bold tracking-widest">{formattedTime}</span>
            </div>
          </div>

          {/* Main User Greeting & Details */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-6">
              {/* Large 64px Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-600 p-[1.5px] shadow-glow-cyan shrink-0">
                <div className="w-full h-full bg-[#090d16] rounded-[15px] flex items-center justify-center text-2xl font-black text-white uppercase">
                  {user.name.charAt(0)}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    Welcome Back, {user.name.split(' ')[0]}
                  </h1>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-sky-500/20 text-sky-300 border border-sky-500/30 shadow-glow-cyan">
                    {user.role}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-2">
                  <span>CampusOS Command Center</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-sky-400 font-medium">{user.email}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Action Dock Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 relative z-10 border-t border-white/10 pt-6">
            <a
              href="/"
              className="px-4 py-2.5 rounded-xl glass-panel-interactive text-xs font-bold text-slate-200 hover:text-white flex items-center gap-2 border border-white/15 hover:border-sky-400/40"
            >
              <ExternalLink className="w-4 h-4 text-sky-400" /> Public Portal
            </a>

            <button
              onClick={() => alert('Campus Pulse Notifications synchronized.')}
              className="px-4 py-2.5 rounded-xl glass-panel-interactive text-xs font-bold text-slate-200 hover:text-white flex items-center gap-2 border border-white/15 hover:border-purple-400/40 cursor-pointer"
            >
              <Bell className="w-4 h-4 text-purple-400" /> Notifications <span className="px-1.5 py-0.5 rounded-full bg-purple-500/30 text-purple-300 text-[10px]">3</span>
            </button>

            <button
              onClick={() => alert('NOVA AI Core telemetry online.')}
              className="px-4 py-2.5 rounded-xl glass-panel-interactive text-xs font-bold text-slate-200 hover:text-white flex items-center gap-2 border border-white/15 hover:border-sky-400/40 cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-sky-400" /> AI Core Status
            </button>

            <div className="ml-auto text-xs font-mono text-slate-400 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-500" /> Last Login: Today ({new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
            </div>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* SECTION 3: STATISTICS OVERVIEW (LARGE GLASS CARDS)       */}
        {/* ========================================================= */}
        {user.role === 'ADMIN' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1: TOTAL STUDENTS */}
              <motion.div whileHover={{ y: -6 }} className="glass-panel p-6 sm:p-8 rounded-[28px] border border-white/12 bg-[#070a14]/80 space-y-4 flex flex-col justify-between shadow-2xl hover:border-sky-400/40 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">TOTAL STUDENTS</span>
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shadow-glow-cyan">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-4xl font-black text-white gradient-text">3,450</div>
                <p className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +12% this academic year
                </p>
              </motion.div>

              {/* Card 2: FACULTY MEMBERS */}
              <motion.div whileHover={{ y: -6 }} className="glass-panel p-6 sm:p-8 rounded-[28px] border border-white/12 bg-[#070a14]/80 space-y-4 flex flex-col justify-between shadow-2xl hover:border-purple-400/40 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">FACULTY MEMBERS</span>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-400 shadow-glow-purple">
                    <BookOpen className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-4xl font-black text-white gradient-text">185</div>
                <p className="text-xs text-slate-400">Across 5 departments</p>
              </motion.div>

              {/* Card 3: TEACHER SECRET CODE */}
              <motion.div whileHover={{ y: -6 }} className="glass-panel p-6 sm:p-8 rounded-[28px] border border-white/12 bg-[#070a14]/80 space-y-4 flex flex-col justify-between shadow-2xl hover:border-amber-400/40 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">TEACHER SECRET CODE</span>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <Key className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-mono font-black text-amber-300 tracking-wider">TEACHER2026</div>
                <p className="text-xs text-slate-400">Required for teacher signup</p>
              </motion.div>

              {/* Card 4: TIMETABLE STATUS */}
              <motion.div whileHover={{ y: -6 }} className="glass-panel p-6 sm:p-8 rounded-[28px] border border-white/12 bg-[#070a14]/80 space-y-4 flex flex-col justify-between shadow-2xl hover:border-emerald-400/40 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">TIMETABLE STATUS</span>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-xl font-black text-emerald-400 uppercase tracking-tight leading-snug">
                  GENERATED & SYNCED
                </div>
                <p className="text-xs text-slate-400">Zero collisions detected</p>
              </motion.div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 4: COMMAND CENTER MASTER CONTROL PANEL           */}
            {/* ========================================================= */}
            <div className="glass-panel rounded-[36px] border border-white/12 bg-[#070a14]/80 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-2xl">
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-sky-400" />
                  <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Command Center</h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                  Phase 1 system initialized. Full management modules (Timetable Generator, Announcements, User Management, Calendar) will expand in Phase 2 & 3.
                </p>

                {/* Control Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => alert('Timetable Engine initialized: 0 collisions found.')}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs shadow-glow-cyan flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Zap className="w-4 h-4" /> Launch Timetable Engine
                  </button>
                  <button
                    onClick={() => alert('Notice dispatch matrix open.')}
                    className="px-5 py-3 rounded-2xl glass-panel-interactive text-white font-bold text-xs flex items-center gap-2 border border-white/15 cursor-pointer"
                  >
                    <Radio className="w-4 h-4 text-purple-400" /> Dispatch Campus Notice
                  </button>
                </div>
              </div>

              {/* 3D Isometric Server Cube Graphic */}
              <div className="md:col-span-4 flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Floor Grid Ellipse & Rings */}
                    <ellipse cx="100" cy="140" rx="70" ry="25" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="4 4" />
                    <ellipse cx="100" cy="140" rx="50" ry="18" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />

                    {/* Isometric Server Cube Stack */}
                    <g className="animate-pulse">
                      {/* Top Face */}
                      <path d="M100 45 L145 65 L100 85 L55 65 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
                      {/* Left Face */}
                      <path d="M55 65 L100 85 L100 125 L55 105 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                      {/* Right Face */}
                      <path d="M100 85 L145 65 L145 105 L100 125 Z" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />

                      {/* Server LED Lines */}
                      <line x1="70" y1="85" x2="90" y2="94" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="70" y1="96" x2="90" y2="105" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="115" cy="85" r="2.5" fill="#34d399" />
                      <circle cx="125" cy="80" r="2.5" fill="#38bdf8" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* FACULTY WORKSPACE VIEW                                    */}
        {/* ========================================================= */}
        {user.role === 'TEACHER' && (
          <div className="space-y-8">
            <div className="glass-panel p-8 rounded-[32px] border border-white/12 space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-400" /> Faculty Workspace Schedule
              </h2>
              <p className="text-sm text-slate-300">
                Assigned Teaching Modules:{' '}
                <strong className="text-sky-400 font-mono">{user.subjects?.join(', ') || 'Computer Science & Software Eng.'}</strong>
              </p>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STUDENT WORKSPACE VIEW                                    */}
        {/* ========================================================= */}
        {user.role === 'STUDENT' && (
          <div className="space-y-8">
            <div className="glass-panel p-8 rounded-[32px] border border-white/12 space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-400" /> Student Workspace Hub
              </h2>
              <p className="text-sm text-slate-300">
                USN: <strong className="text-sky-400 font-mono">{user.usn || '1NG22CS045'}</strong> • Department:{' '}
                <strong className="text-sky-400">{user.department || 'CSE'}</strong> • Section:{' '}
                <strong className="text-sky-400">{user.section || 'A'}</strong>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
