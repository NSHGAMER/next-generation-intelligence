import React from 'react';
import { Sparkles, ArrowUp, GraduationCap, ShieldCheck, Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Footer: React.FC = () => {
  const { openAuthModal } = useAuth();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const marqueeItems = [
    'Admissions Open',
    'Academic Excellence',
    'Innovation',
    'Campus Events',
    'Hackathons',
    'Placements',
    'Research',
    'Student Success',
  ];

  return (
    <footer className="relative bg-[#03050b] border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* 1. MASSIVE KEYNOTE TYPOGRAPHY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20 space-y-6">
        <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tighter text-white leading-none uppercase">
          THE FUTURE <br />
          <span className="gradient-text">STARTS HERE</span>
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto font-light">
          CampusOS — One Campus. One Intelligence. Infinite Possibilities.
        </p>
      </div>

      {/* 2. SCROLLING MARQUEE */}
      <div className="w-full overflow-hidden border-y border-white/10 bg-sky-950/20 py-4 mb-16">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-10 text-xs font-bold tracking-widest text-sky-300 uppercase">
          {marqueeItems.concat(marqueeItems).concat(marqueeItems).map((item, idx) => (
            <span key={idx} className="flex items-center gap-10">
              <span>{item}</span>
              <span className="text-sky-500 font-bold">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 3. CALL TO ACTION PANEL */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 mb-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Welcome to <span className="gradient-text">SICM</span>
            </h3>
            <p className="text-slate-400 text-sm max-w-xl">
              Seshadripuram Institute of Commerce and Management — Powered by CampusOS Intelligence Engine.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => openAuthModal('student-signup')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-sm shadow-glow-cyan flex items-center gap-2 transition-all hover:scale-105"
            >
              <GraduationCap className="w-4 h-4" /> Student Portal
            </button>
            <button
              onClick={() => openAuthModal('login')}
              className="px-6 py-3.5 rounded-2xl glass-panel-interactive text-white font-semibold text-sm flex items-center gap-2 border-white/20 hover:scale-105"
            >
              <ShieldCheck className="w-4 h-4 text-sky-400" /> Enter Campus
            </button>
          </div>
        </div>

        {/* 4. MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-purple-500 p-[1px] shadow-glow-cyan">
                <div className="w-full h-full bg-[#090d16] rounded-[11px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-sky-400" />
                </div>
              </div>
              <span className="text-xl font-black tracking-tight text-white uppercase">
                NEXT-GENERATION
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Seshadripuram Institute of Commerce and Management — Transforming higher education through CampusOS zero-collision scheduling, live campus notices, and academic performance intelligence.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-sky-400 transition-colors">About College</a></li>
              <li><a href="#departments" className="hover:text-sky-400 transition-colors">Departments</a></li>
              <li><a href="#contact" className="hover:text-sky-400 transition-colors">Contact</a></li>
              <li><a href="#announcements" className="hover:text-sky-400 transition-colors">Campus Pulse</a></li>
              <li><a href="#calendar" className="hover:text-sky-400 transition-colors">Academic Timeline</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">Institution</h4>
            <p className="text-sm font-semibold text-slate-200 leading-snug">
              Seshadripuram Institute of Commerce and Management
            </p>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Affiliated with Bengaluru City University. Operating on CampusOS AI Architecture.
            </p>
          </div>
        </div>

        {/* 5. FOOTER BOTTOM */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 CampusOS • Seshadripuram Institute of Commerce and Management. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            Powered by <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" /> NEXT-GENERATION INTELLIGENCE
          </div>
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full glass-panel hover:border-sky-400/50 text-slate-300 hover:text-sky-400 transition-all cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
