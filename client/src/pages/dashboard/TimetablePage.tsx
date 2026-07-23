import React from 'react';
import { Clock, Zap, BookOpen, User, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export const TimetablePage: React.FC = () => {
  const schedule = [
    { time: '09:00 AM - 10:00 AM', subject: 'Artificial Intelligence & Neural Networks', room: 'Lab 402', faculty: 'Dr. Sarah Jenkins', active: true },
    { time: '10:00 AM - 11:00 AM', subject: 'Data Structures & Algorithms', room: 'Hall B', faculty: 'Prof. Alan Turing', active: false },
    { time: '11:15 AM - 12:15 PM', subject: 'Cloud Native Systems & Kubernetes', room: 'Lab 305', faculty: 'Dr. Michael Vance', active: false },
    { time: '01:15 PM - 02:15 PM', subject: 'Database Management Systems', room: 'Seminar Hall 1', faculty: 'Prof. Elena Rostova', active: false },
    { time: '02:15 PM - 04:15 PM', subject: 'Software Engineering Project Lab', room: 'Innovation Center', faculty: 'Dr. Sarah Jenkins', active: false },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold uppercase">
            <Clock className="w-3.5 h-3.5" /> LIVE TIMETABLE MATRIX
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Interactive Timetable</h1>
          <p className="text-sm text-slate-300 max-w-xl">
            Real-time automated scheduling engine synced across faculty, student groups, and smart lecture halls.
          </p>
        </div>

        <button className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-sky-600 hover:from-emerald-400 hover:to-sky-500 text-white font-bold text-xs shadow-glow-cyan flex items-center gap-2 transition-all cursor-pointer shrink-0">
          <Zap className="w-4 h-4" /> Re-Sync Engine
        </button>
      </motion.div>

      {/* Schedule Timeline Grid */}
      <div className="space-y-4">
        {schedule.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08 }}
            className={`glass-panel p-6 rounded-[24px] border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${
              item.active
                ? 'border-emerald-500/50 bg-gradient-to-r from-emerald-500/15 via-[#070a14] to-transparent shadow-lg'
                : 'border-white/10 bg-[#070a14]/80'
            }`}
          >
            <div className="flex items-center gap-5">
              <div className="px-3.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono font-bold text-sky-400 shrink-0">
                {item.time}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white">{item.subject}</h3>
                  {item.active && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      LIVE NOW
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 flex items-center gap-4">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-slate-500" /> {item.faculty}</span>
                  <span className="flex items-center gap-1 text-sky-400"><MapPin className="w-3.5 h-3.5" /> {item.room}</span>
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
