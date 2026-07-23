import React, { useState } from 'react';
import { Sparkles, Bot, X, Send, ChevronRight, Zap, Command, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const NovaAICore: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'jsr' | 'user'; text: string }>>([
    {
      role: 'jsr',
      text: 'Hi Welcome To Campus Portal. How can CampusOS help you today?',
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    // Add user query
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    if (!textToSend) setInput('');

    // Simulate AI Core response
    setTimeout(() => {
      let reply = 'CampusOS AI Core is synchronized with your academic timeline.';
      const lower = query.toLowerCase();
      if (lower.includes('class') || lower.includes('timetable') || lower.includes('period')) {
        reply = 'Your active period is Period 2: Advanced Algorithms in Lab-402 (CSE-6A). Faculty: Dr. Alan Turing.';
      } else if (lower.includes('notice') || lower.includes('announcement') || lower.includes('pulse')) {
        reply = 'Top Campus Pulse Notice: Campus Hackathon 2026 registration is currently active. Cash prizes up to ₹1.5 Lakhs.';
      } else if (lower.includes('calendar') || lower.includes('event') || lower.includes('exam')) {
        reply = 'Next upcoming academic milestone: Internal Assessment Exams start on August 10, 2026.';
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        reply = 'Greetings. All campus systems are operating at peak efficiency.';
      }
      setMessages((prev) => [...prev, { role: 'nova', text: reply }]);
    }, 600);
  };

  const quickPrompts = [
    'Show my next class',
    'Latest Campus Pulse',
    'Academic Calendar',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="mb-4 w-80 sm:w-96 rounded-3xl glass-panel p-5 border border-sky-500/30 shadow-2xl backdrop-blur-2xl bg-[#090d16]/90 text-slate-100 flex flex-col h-[420px] justify-between relative overflow-hidden"
          >
            {/* Ambient Background Aura */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 relative z-10">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-500 p-[1px] shadow-glow-cyan">
                  <div className="w-full h-full bg-[#090d16] rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-wide text-white flex items-center gap-1.5">
                    JSR <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-mono">AI CORE</span>
                  </h4>
                  <p className="text-[10px] text-slate-400">CampusOS Intelligence Assistant</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 relative z-10 pr-1 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${m.role === 'user'
                      ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-br-none shadow-glow-cyan font-medium'
                      : 'glass-panel text-slate-200 rounded-bl-none border border-white/10'
                      }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Prompts */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 relative z-10 scrollbar-none">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-full glass-panel hover:bg-white/10 text-[10px] text-sky-300 border border-sky-500/30 transition-colors flex items-center gap-1 shrink-0"
                >
                  <Zap className="w-3 h-3 text-sky-400" /> {p}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 pt-2 border-t border-white/10 relative z-10"
            >
              <input
                type="text"
                placeholder="Ask JSR anything about CampusOS..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl glass-input text-xs"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white transition-colors shadow-glow-cyan"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Orb Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative group flex items-center gap-3 px-4 py-3 rounded-full glass-panel border border-sky-400/40 text-white shadow-2xl backdrop-blur-xl hover:border-sky-300 transition-all bg-[#090d16]/90 cursor-pointer"
      >
        {/* Breathing Glowing Ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 opacity-40 blur-md group-hover:opacity-75 transition duration-500 animate-pulse pointer-events-none" />

        <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-600 flex items-center justify-center shadow-glow-cyan">
          <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
        </div>

        <div className="relative text-left hidden sm:block">
          <span className="block text-xs font-black tracking-wide text-white flex items-center gap-1">
            JSR <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </span>
          <span className="block text-[10px] text-sky-300 font-medium -mt-0.5">AI Core System</span>
        </div>
      </motion.button>
    </div>
  );
};
