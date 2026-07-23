import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, Sparkles, Key, Mail, Lock, User, Phone, BookOpen, GraduationCap, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    authModalMode,
    closeAuthModal,
    openAuthModal,
    login,
    registerStudent,
    registerTeacher,
    verifyOTP,
    forgotPassword,
    pendingEmail,
  } = useAuth();

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Student Form State
  const [studentForm, setStudentForm] = useState({
    name: '',
    usn: '',
    email: '',
    phone: '',
    department: 'CSE',
    course: 'B.Tech',
    year: '1st Year',
    semester: 'Semester 1',
    section: 'A',
    password: '',
  });

  // Teacher Form State
  const [teacherForm, setTeacherForm] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'CSE',
    subjects: 'Data Structures, AI',
    secretCode: '',
    password: '',
  });

  // OTP State
  const [otpCode, setOtpCode] = useState('');

  if (!authModalMode) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      await login(loginEmail, loginPassword);
    } catch (err: any) {
      if (err.response?.data?.requireOTP) {
        openAuthModal('otp', err.response.data.email);
        setErrorMsg('Please verify the OTP code sent to your email.');
      } else {
        setErrorMsg(err.response?.data?.message || 'Login failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStudentSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      await registerStudent(studentForm);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const payload = {
        ...teacherForm,
        subjects: teacherForm.subjects.split(',').map((s) => s.trim()),
      };
      await registerTeacher(payload);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Teacher registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      await verifyOTP(otpCode);
      setSuccessMsg('Account verified successfully!');
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Glow decoration */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-sky-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl" />

        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-2.5 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400 mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black tracking-tight text-white">
            {authModalMode === 'login' && 'Enter Campus'}
            {authModalMode === 'student-signup' && 'Student Registration'}
            {authModalMode === 'teacher-signup' && 'Teacher Portal Signup'}
            {authModalMode === 'otp' && 'Verify OTP Code'}
            {authModalMode === 'forgot-password' && 'Password Recovery'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            CampusOS • Academic Intelligence Operating System
          </p>
        </div>

        {/* Tabs switcher for Login / Student / Teacher */}
        {(authModalMode === 'login' || authModalMode === 'student-signup' || authModalMode === 'teacher-signup') && (
          <div className="flex bg-slate-900/80 p-1 rounded-xl border border-white/10 mb-6 text-xs font-semibold">
            <button
              onClick={() => openAuthModal('login')}
              className={`flex-1 py-2 rounded-lg transition-all ${
                authModalMode === 'login' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Enter Campus
            </button>
            <button
              onClick={() => openAuthModal('student-signup')}
              className={`flex-1 py-2 rounded-lg transition-all ${
                authModalMode === 'student-signup' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Student Join
            </button>
            <button
              onClick={() => openAuthModal('teacher-signup')}
              className={`flex-1 py-2 rounded-lg transition-all ${
                authModalMode === 'teacher-signup' ? 'bg-sky-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              Teacher Join
            </button>
          </div>
        )}

        {/* Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* 1. LOGIN FORM */}
        {authModalMode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="admin@nextgen.edu or student@nextgen.edu"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-sm shadow-glow-cyan transition-all"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>

            <div className="text-center pt-2">
              <span className="text-xs text-slate-400">Default Admin Credentials: </span>
              <code className="text-xs text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                admin@nextgen.edu / Admin@123456
              </code>
            </div>
          </form>
        )}

        {/* 2. STUDENT SIGNUP FORM */}
        {authModalMode === 'student-signup' && (
          <form onSubmit={handleStudentSignupSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Mercer"
                  value={studentForm.name}
                  onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">USN / Roll No</label>
                <input
                  type="text"
                  required
                  placeholder="1NG22CS045"
                  value={studentForm.usn}
                  onChange={(e) => setStudentForm({ ...studentForm, usn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  required
                  placeholder="alex@student.edu"
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Phone</label>
                <input
                  type="tel"
                  required
                  placeholder="+19876543210"
                  value={studentForm.phone}
                  onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Dept</label>
                <select
                  value={studentForm.department}
                  onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })}
                  className="w-full px-2 py-2 rounded-xl glass-input text-xs bg-slate-900"
                >
                  <option value="CSE">CSE</option>
                  <option value="ISE">ISE</option>
                  <option value="ECE">ECE</option>
                  <option value="AIR">AIR</option>
                  <option value="MECH">MECH</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Year</label>
                <select
                  value={studentForm.year}
                  onChange={(e) => setStudentForm({ ...studentForm, year: e.target.value })}
                  className="w-full px-2 py-2 rounded-xl glass-input text-xs bg-slate-900"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Section</label>
                <select
                  value={studentForm.section}
                  onChange={(e) => setStudentForm({ ...studentForm, section: e.target.value })}
                  className="w-full px-2 py-2 rounded-xl glass-input text-xs bg-slate-900"
                >
                  <option value="A">Section A</option>
                  <option value="B">Section B</option>
                  <option value="C">Section C</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={studentForm.password}
                onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
                className="w-full px-3 py-2 rounded-xl glass-input text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-xs shadow-glow-cyan transition-all mt-2"
            >
              {loading ? 'Creating Account...' : 'Complete Student Registration'}
            </button>
          </form>
        )}

        {/* 3. TEACHER SIGNUP FORM */}
        {authModalMode === 'teacher-signup' && (
          <form onSubmit={handleTeacherSignupSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">Teacher Full Name</label>
              <input
                type="text"
                required
                placeholder="Dr. Sarah Connor"
                value={teacherForm.name}
                onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl glass-input text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  required
                  placeholder="sarah@nextgen.edu"
                  value={teacherForm.email}
                  onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Phone</label>
                <input
                  type="tel"
                  required
                  placeholder="+19876543210"
                  value={teacherForm.phone}
                  onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">Department & Subjects</label>
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={teacherForm.department}
                  onChange={(e) => setTeacherForm({ ...teacherForm, department: e.target.value })}
                  className="px-2 py-2 rounded-xl glass-input text-xs bg-slate-900"
                >
                  <option value="CSE">CSE</option>
                  <option value="ISE">ISE</option>
                  <option value="ECE">ECE</option>
                  <option value="AIR">AIR</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="Subjects (comma separated)"
                  value={teacherForm.subjects}
                  onChange={(e) => setTeacherForm({ ...teacherForm, subjects: e.target.value })}
                  className="col-span-2 px-3 py-2 rounded-xl glass-input text-xs"
                />
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30">
              <label className="block text-[11px] font-semibold text-amber-300 mb-1 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5" /> Admin Secret Code (Required)
              </label>
              <input
                type="text"
                required
                placeholder="Enter secret code (Default: TEACHER2026)"
                value={teacherForm.secretCode}
                onChange={(e) => setTeacherForm({ ...teacherForm, secretCode: e.target.value })}
                className="w-full px-3 py-2 rounded-xl glass-input text-xs text-amber-200 uppercase font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={teacherForm.password}
                onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                className="w-full px-3 py-2 rounded-xl glass-input text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-xs shadow-glow-cyan transition-all mt-2"
            >
              {loading ? 'Verifying Code...' : 'Register Teacher Account'}
            </button>
          </form>
        )}

        {/* 4. OTP VERIFICATION FORM */}
        {authModalMode === 'otp' && (
          <form onSubmit={handleOTPSubmit} className="space-y-4 text-center">
            <p className="text-xs text-slate-300">
              An OTP verification code was dispatched to: <br />
              <strong className="text-sky-400 font-mono text-sm">{pendingEmail}</strong>
            </p>

            <div className="my-4">
              <input
                type="text"
                required
                maxLength={6}
                placeholder="123456"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-48 text-center text-2xl font-mono font-bold tracking-widest py-3 rounded-2xl glass-input text-sky-400 border-sky-500/40"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-sm shadow-glow-cyan transition-all"
            >
              {loading ? 'Verifying OTP...' : 'Verify OTP & Access Portal'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
