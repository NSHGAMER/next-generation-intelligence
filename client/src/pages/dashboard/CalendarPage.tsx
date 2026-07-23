import React from 'react';
import { Calendar as CalendarIcon, Clock, Sparkles, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const CalendarPage: React.FC = () => {
  const events = [
    { month: 'AUG', day: '10', title: 'End Semester Theory Examinations Commence', time: '09:30 AM - 12:30 PM', tag: 'EXAMS' },
    { month: 'SEP', day: '05', title: 'Teachers Day Celebration & Honors Keynote', time: '10:00 AM - 01:00 PM', tag: 'CEREMONY' },
    { month: 'OCT', day: '15', title: 'International Academic Research Symposium', time: '09:00 AM - 05:00 PM', tag: 'SYMPOSIUM' },
    { month: 'NOV', day: '20', title: 'CampusOS Hackathon & Innovation Expo', time: '48 HOURS LIVE', tag: 'HACKATHON' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-sky-500/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-mono font-bold uppercase">
            <CalendarIcon className="w-3.5 h-3.5" /> ACADEMIC TIMELINE & CALENDAR
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Academic Calendar 2026</h1>
          <p className="text-sm text-slate-300 max-w-xl">
            Synchronized schedule for academic terms, examination cycles, holidays, and campus events.
          </p>
        </div>
      </motion.div>

      {/* Events Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((event, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="glass-panel p-7 rounded-[28px] border border-white/10 bg-[#070a14]/80 flex items-start gap-6 shadow-xl hover:border-purple-400/40 transition-all"
          >
            {/* Calendar Date Pill */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-600/20 border border-purple-500/30 flex flex-col items-center justify-center text-center shrink-0">
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">{event.month}</span>
              <span className="text-2xl font-black text-white">{event.day}</span>
            </div>

            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {event.tag}
              </span>
              <h3 className="text-base font-bold text-white leading-snug">{event.title}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                <Clock className="w-3.5 h-3.5 text-purple-400" /> {event.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
