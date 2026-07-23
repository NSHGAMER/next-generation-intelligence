import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import {
  Sparkles,
  Crown,
  GraduationCap,
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Clock,
  Building2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export const LoginPage: React.FC = () => {
  const { login, openAuthModal, user } = useAuth();
  const navigate = useNavigate();

  // Selected Role Tab ('ADMIN' | 'TEACHER' | 'STUDENT')
  const [selectedRole, setSelectedRole] = useState<UserRole>('STUDENT');

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  // Status & Feedback States
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successSuccessState, setSuccessSuccessState] = useState(false);

  // GSAP Animation refs
  const heroImageRef = useRef<HTMLDivElement>(null);
  const floatCard1Ref = useRef<HTMLDivElement>(null);
  const floatCard2Ref = useRef<HTMLDivElement>(null);

  // Auto-fill preset helper when changing role tab for seamless testing
  useEffect(() => {
    setErrorMsg('');
    if (selectedRole === 'ADMIN') {
      setEmail('admin@nextgen.edu');
      setPassword('Admin@123456');
    } else if (selectedRole === 'TEACHER') {
      setEmail('teacher@nextgen.edu');
      setPassword('Teacher@123456');
    } else {
      setEmail('student@nextgen.edu');
      setPassword('Student@123456');
    }
  }, [selectedRole]);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !successSuccessState) {
      navigate('/dashboard');
    }
  }, [user, navigate, successSuccessState]);

  // GSAP continuous floating animations for right panel hero
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (floatCard1Ref.current && floatCard2Ref.current) {
        gsap.to(floatCard1Ref.current, {
          y: -12,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(floatCard2Ref.current, {
          y: 12,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.5,
        });
      }
    }, heroImageRef);

    return () => ctx.revert();
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await login(email, password);
      if (res) {
        setSuccessSuccessState(true);
        setTimeout(() => {
          navigate('/dashboard');
        }, 800);
      }
    } catch (err: any) {
      if (err.response?.data?.requireOTP) {
        openAuthModal('otp', err.response.data.email);
        setErrorMsg('Please verify the OTP code sent to your email.');
      } else {
        setErrorMsg(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-hidden aurora-bg">
      {/* Background Animated Blur Circles & Grid Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-sky-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/15 rounded-full blur-[160px] pointer-events-none animate-pulse-glow" />

      {/* Main Container Card with Success Transition */}
      <motion.div
        animate={
          successSuccessState
            ? { scale: 0.94, opacity: 0, filter: 'blur(12px)' }
            : { scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl glass-panel rounded-[32px] border border-white/15 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[680px]"
      >
        {/* ========================================================= */}
        {/* LEFT SIDE: AUTHENTICATION PANEL (lg:col-span-7 or 6)        */}
        {/* ========================================================= */}
        <div className="lg:col-span-6 p-6 sm:p-10 md:p-12 flex flex-col justify-between relative z-10">
          {/* Top Logo & College Branding */}
          <div className="space-y-4">
            <a href="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-500 p-[1px] shadow-glow-cyan">
                <div className="w-full h-full bg-[#090d16] rounded-[15px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                  <Sparkles className="w-6 h-6 text-sky-400 group-hover:text-white transition-colors" />
                </div>
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white flex items-center gap-1.5 font-sans">
                  NEXT-GEN <span className="gradient-text">INTELLIGENCE</span>
                </span>
                <span className="block text-[11px] text-slate-400 font-medium tracking-wider uppercase">
                  CampusOS • Academic Operating System
                </span>
              </div>
            </a>

            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Enter Campus
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Select your workspace to access real-time academic intelligence
              </p>
            </div>
          </div>

          {/* Role Selector Tabs (3 Roles: Administrator, Teacher, Student) */}
          <div className="my-6">
            <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-slate-950/80 border border-white/10 shadow-inner">
              {/* Administrator Tab */}
              <button
                type="button"
                onClick={() => setSelectedRole('ADMIN')}
                className={`relative py-2.5 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  selectedRole === 'ADMIN' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {selectedRole === 'ADMIN' && (
                  <motion.div
                    layoutId="roleTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-xl shadow-glow-cyan"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Crown className="w-4 h-4 relative z-10 text-amber-300" />
                <span className="relative z-10 truncate">Admin</span>
              </button>

              {/* Teacher Tab */}
              <button
                type="button"
                onClick={() => setSelectedRole('TEACHER')}
                className={`relative py-2.5 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  selectedRole === 'TEACHER' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {selectedRole === 'TEACHER' && (
                  <motion.div
                    layoutId="roleTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-xl shadow-glow-cyan"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <BookOpen className="w-4 h-4 relative z-10 text-sky-300" />
                <span className="relative z-10 truncate">Teacher</span>
              </button>

              {/* Student Tab */}
              <button
                type="button"
                onClick={() => setSelectedRole('STUDENT')}
                className={`relative py-2.5 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  selectedRole === 'STUDENT' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {selectedRole === 'STUDENT' && (
                  <motion.div
                    layoutId="roleTabBg"
                    className="absolute inset-0 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-xl shadow-glow-cyan"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <GraduationCap className="w-4 h-4 relative z-10 text-purple-300" />
                <span className="relative z-10 truncate">Student</span>
              </button>
            </div>
          </div>

          {/* Form Section with AnimatePresence */}
          <AnimatePresence mode="wait">
            <motion.form
              key={selectedRole}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleLoginSubmit}
              className="space-y-4"
            >
              {/* Alert Feedback */}
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2 animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {successSuccessState && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Authentication successful! Launching Portal...</span>
                </div>
              )}

              {/* Email Input */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">
                  {selectedRole === 'ADMIN' && 'Administrator Email'}
                  {selectedRole === 'TEACHER' && 'Faculty Email Address'}
                  {selectedRole === 'STUDENT' && 'Student Email Address'}
                </label>
                <div className="relative group">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
                  <input
                    type="email"
                    required
                    placeholder={
                      selectedRole === 'ADMIN'
                        ? 'admin@nextgen.edu'
                        : selectedRole === 'TEACHER'
                        ? 'teacher@nextgen.edu'
                        : 'student@nextgen.edu'
                    }
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:border-sky-400 transition-all"
                  />
                </div>
              </div>

              {/* Password Input with Show/Hide Toggle */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-300">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 group-focus-within:text-sky-400 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl glass-input text-sm focus:border-sky-400 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-700 text-sky-500 focus:ring-sky-500 bg-slate-900"
                  />
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  onClick={() => openAuthModal('forgot-password')}
                  className="text-sky-400 hover:text-sky-300 font-semibold hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Action Button */}
              <button
                type="submit"
                disabled={loading || successSuccessState}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-black text-sm shadow-glow-cyan flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] mt-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Connecting to CampusOS...
                  </span>
                ) : (
                  <>
                    <span>Enter {selectedRole === 'ADMIN' ? 'Command Center' : selectedRole === 'TEACHER' ? 'Faculty Workspace' : 'Student Workspace'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          </AnimatePresence>

          {/* Conditional Sign Up Prompts per Role Requirement */}
          <div className="pt-6 border-t border-white/10 text-center text-xs text-slate-400">
            {selectedRole === 'ADMIN' && (
              <p className="text-slate-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Admin credentials are created manually by Institution System.</span>
              </p>
            )}

            {selectedRole === 'TEACHER' && (
              <p>
                Don't have a teacher account?{' '}
                <button
                  onClick={() => openAuthModal('teacher-signup')}
                  className="text-sky-400 font-bold hover:underline"
                >
                  Sign Up
                </button>
              </p>
            )}

            {selectedRole === 'STUDENT' && (
              <p>
                Don't have an account?{' '}
                <button
                  onClick={() => openAuthModal('student-signup')}
                  className="text-sky-400 font-bold hover:underline"
                >
                  Create Account
                </button>
              </p>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT SIDE: ANIMATED HERO SHOWCASE (lg:col-span-6)         */}
        {/* ========================================================= */}
        <div
          ref={heroImageRef}
          className="hidden lg:flex lg:col-span-6 relative p-10 flex-col justify-between overflow-hidden bg-cover bg-center border-l border-white/10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop')`,
          }}
        >
          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/70 to-[#050811]/40" />
          <div className="absolute inset-0 bg-sky-950/20 backdrop-brightness-75" />

          {/* Floating Top Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3.5 py-1.5 rounded-full glass-panel text-[11px] font-bold text-sky-300 border-sky-400/30 flex items-center gap-2 shadow-glow-cyan">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              SYSTEM STATUS: ONLINE
            </span>
          </div>

          {/* Middle Floating Feature Cards (GSAP animated) */}
          <div className="relative z-10 space-y-4 my-auto py-12">
            <div
              ref={floatCard1Ref}
              className="glass-panel rounded-2xl p-4 border-white/15 max-w-sm backdrop-blur-xl shadow-2xl space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs text-sky-400 font-bold">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Timetable Engine
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                  ZERO CONFLICT
                </span>
              </div>
              <p className="text-xs font-semibold text-white">Automated Teacher & Room Allocations</p>
              <p className="text-[11px] text-slate-300">Synchronized live across all student sections.</p>
            </div>

            <div
              ref={floatCard2Ref}
              className="glass-panel rounded-2xl p-4 border-white/15 max-w-sm ml-auto backdrop-blur-xl shadow-2xl space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs text-purple-400 font-bold">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" /> Campus Announcements
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px]">
                  REAL TIME
                </span>
              </div>
              <p className="text-xs font-semibold text-white">Instant Department Notifications</p>
              <p className="text-[11px] text-slate-300">Priority filters, attachments & PDF exports.</p>
            </div>
          </div>

          {/* Bottom Heading & Subtitle */}
          <div className="relative z-10 space-y-2">
            <h3 className="text-3xl font-black text-white tracking-tight leading-tight">
              NEXT-GENERATION <br />
              <span className="gradient-text">INTELLIGENCE</span>
            </h3>
            <p className="text-sm font-medium text-slate-300 leading-relaxed">
              Empowering Education Through Technology. Replaces manual notice boards and timetable sheets with cloud intelligence.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
