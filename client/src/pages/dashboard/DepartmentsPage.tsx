import React from 'react';
import { Landmark, Users, BookOpen, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const DepartmentsPage: React.FC = () => {
  const departments = [
    { name: 'Computer Science & Engineering', code: 'CSE', students: 1200, faculty: 45, labs: 12 },
    { name: 'Artificial Intelligence & Data Science', code: 'AI&DS', students: 850, faculty: 32, labs: 8 },
    { name: 'Electronics & Communication', code: 'ECE', students: 900, faculty: 38, labs: 10 },
    { name: 'Mechanical Engineering', code: 'MECH', students: 500, faculty: 25, labs: 9 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 shadow-2xl space-y-2"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold uppercase">
          <Landmark className="w-3.5 h-3.5" /> ACADEMIC WINGS
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Departments Overview</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Core engineering divisions, research labs, faculty portfolios, and academic wing telemetry.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departments.map((dept, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="glass-panel p-7 rounded-[28px] border border-white/10 bg-[#070a14]/80 space-y-4 shadow-xl hover:border-sky-400/40 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-sky-500/20 text-sky-300 border border-sky-500/30">
                {dept.code}
              </span>
              <span className="text-xs text-slate-400 font-mono">{dept.labs} Specialized Labs</span>
            </div>

            <h3 className="text-xl font-bold text-white leading-tight">{dept.name}</h3>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Users className="w-4 h-4 text-sky-400" /> {dept.students} Enrolled
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <BookOpen className="w-4 h-4 text-purple-400" /> {dept.faculty} Faculty
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
