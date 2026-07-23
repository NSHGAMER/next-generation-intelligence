import React from 'react';
import { Megaphone, Bell, Sparkles, Filter, Pin } from 'lucide-react';
import { motion } from 'framer-motion';

export const AnnouncementsPage: React.FC = () => {
  const notices = [
    {
      id: 1,
      title: 'End Semester Examination Schedule & Guidelines 2026',
      category: 'EXAMINATIONS',
      date: 'JULY 22, 2026',
      author: 'Office of Controller of Examinations',
      urgent: true,
      body: 'All undergraduate and postgraduate students are hereby notified that the final semester theory and laboratory examinations will commence from August 10, 2026. Hall tickets will be issued via the CampusOS portal starting August 1.',
    },
    {
      id: 2,
      title: 'Annual AI & Robotics Hackathon — HackCampus 2026 Registration Open',
      category: 'EVENTS',
      date: 'JULY 20, 2026',
      author: 'Department of Computer Science & Innovation Cell',
      urgent: false,
      body: 'Registration is now open for the 48-hour flagship hackathon. Total cash prizes worth ₹2,50,000 up for grabs. Teams of 2-4 students can apply before July 30.',
    },
    {
      id: 3,
      title: 'Campus Central Library Hours Extended for Exam Preparation',
      category: 'FACILITIES',
      date: 'JULY 18, 2026',
      author: 'Central Library Administration',
      urgent: false,
      body: 'The Central Digital Library will remain open 24/7 with enhanced high-speed Wi-Fi and quiet study pods from July 25 through August 25, 2026.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold uppercase">
            <Megaphone className="w-3.5 h-3.5" /> CAMPUS PULSE MATRIX
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Announcements & Notices</h1>
          <p className="text-sm text-slate-300 max-w-xl">
            Real-time official broadcasts, examination schedules, event alerts, and circulars directly from campus administration.
          </p>
        </div>

        <button className="px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs shadow-glow-cyan flex items-center gap-2 transition-all cursor-pointer shrink-0">
          <Bell className="w-4 h-4" /> Subscribe to Alerts
        </button>
      </motion.div>

      {/* Notices Feed Grid */}
      <div className="grid grid-cols-1 gap-6">
        {notices.map((notice) => (
          <motion.div
            key={notice.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            className={`glass-panel p-8 rounded-[28px] border transition-all space-y-4 ${
              notice.urgent
                ? 'border-sky-500/40 bg-gradient-to-r from-sky-500/10 to-transparent'
                : 'border-white/10 bg-[#070a14]/80'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  {notice.category}
                </span>
                {notice.urgent && (
                  <span className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-amber-400">
                    <Pin className="w-3 h-3" /> PINNED NOTICE
                  </span>
                )}
              </div>
              <span className="text-xs font-mono text-slate-400">{notice.date}</span>
            </div>

            <h3 className="text-xl font-bold text-white leading-snug">{notice.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{notice.body}</p>
            <p className="text-xs text-sky-400 font-mono pt-2">Issued by: {notice.author}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
