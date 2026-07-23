import React from 'react';
import { Users, Award, Trophy, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const InterCollegePage: React.FC = () => {
  const achievements = [
    { title: '1st Rank — National Inter-College Hackathon 2026', event: 'HackIndia 2026', team: 'Team Nova OS (CSE)', position: '🏆 Champions (₹1,50,000)' },
    { title: 'Best AI Innovation Award', event: 'Global AI Summit Bengaluru', team: 'DeepMind Campus Chapter', position: '🥇 Gold Medal' },
    { title: 'Runner-up — Inter-University Robotics Championship', event: 'RoboWars 2026', team: 'Robotics Club', position: '🥈 2nd Place' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 bg-gradient-to-r from-purple-500/10 via-sky-500/10 to-amber-500/10 shadow-2xl space-y-2"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-mono font-bold uppercase">
          <Users className="w-3.5 h-3.5" /> INTER-COLLEGE MATRIX
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Inter College & Achievements</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          National and international competition standings, hackathon victories, and student honors.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            className="glass-panel p-7 rounded-[28px] border border-white/10 bg-[#070a14]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl hover:border-amber-400/40 transition-all"
          >
            <div className="space-y-2">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {item.event}
              </span>
              <h3 className="text-xl font-bold text-white leading-tight">{item.title}</h3>
              <p className="text-xs text-slate-400 font-mono">Team: {item.team}</p>
            </div>

            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono font-bold text-amber-300 shrink-0 text-center">
              {item.position}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
