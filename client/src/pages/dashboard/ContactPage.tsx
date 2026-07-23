import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 sm:p-10 rounded-[36px] border border-white/12 bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 shadow-2xl space-y-2"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold uppercase">
          <Mail className="w-3.5 h-3.5" /> HELPDESK & SUPPORT
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Campus Contact & Inquiry</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Connect directly with academic affairs, IT support, or administrative command.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact Information Cards */}
        <div className="md:col-span-5 space-y-4">
          <div className="glass-panel p-6 rounded-[24px] border border-white/10 bg-[#070a14]/80 space-y-2">
            <div className="flex items-center gap-3 text-sky-400">
              <Mail className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">EMAIL HELPDESK</span>
            </div>
            <p className="text-sm font-mono text-white">support@campusos.edu</p>
            <p className="text-xs text-slate-400">24/7 AI-monitored inbox</p>
          </div>

          <div className="glass-panel p-6 rounded-[24px] border border-white/10 bg-[#070a14]/80 space-y-2">
            <div className="flex items-center gap-3 text-purple-400">
              <Phone className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">ADMIN HELPLINE</span>
            </div>
            <p className="text-sm font-mono text-white">+91 (080) 2847-8000</p>
            <p className="text-xs text-slate-400">Mon - Sat: 09:00 AM - 05:00 PM</p>
          </div>

          <div className="glass-panel p-6 rounded-[24px] border border-white/10 bg-[#070a14]/80 space-y-2">
            <div className="flex items-center gap-3 text-emerald-400">
              <MapPin className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">CAMPUS LOCATION</span>
            </div>
            <p className="text-sm text-white font-medium">Main Admin Block, CampusOS Hub</p>
            <p className="text-xs text-slate-400">Innovation Way, Tech Zone, Karnataka</p>
          </div>
        </div>

        {/* Interactive Inquiry Form */}
        <div className="md:col-span-7">
          <div className="glass-panel p-8 rounded-[32px] border border-white/10 bg-[#070a14]/80 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-sky-400" /> Submit Ticket / Query
            </h2>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold text-center">
                ✓ Query submitted successfully! Response dispatched to your registered email.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Brief description of query..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Enter detailed inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs shadow-glow-cyan flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Dispatch Ticket
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
