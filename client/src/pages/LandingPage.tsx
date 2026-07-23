import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { LandingDataResponse } from '../types';
import {
  Sparkles,
  ArrowRight,
  Bell,
  Calendar as CalendarIcon,
  Clock,
  Building2,
  Trophy,
  Users,
  Search,
  Pin,
  MapPin,
  Mail,
  Send,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Briefcase,
  Award,
  Phone,
  ShieldCheck,
  CheckCircle2,
  Image as ImageIcon,
  Flame,
  Globe,
  Star,
  Cpu,
  Layers,
  Zap,
  Radio,
  Share2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// GSAP Magnetic Button Component
const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}> = ({ children, className = '', onClick, type = 'button' }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1.2, 0.4)',
      });
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <button ref={btnRef} type={type} onClick={onClick} className={`inline-block cursor-pointer ${className}`}>
      {children}
    </button>
  );
};

export const LandingPage: React.FC = () => {
  const { openAuthModal } = useAuth();
  const [data, setData] = useState<LandingDataResponse | null>(null);
  const [loading, setLoading] = useState(true);

  // Search & Filter states
  const [announcementSearch, setAnnouncementSearch] = useState('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL');
  const [timetableSearch, setTimetableSearch] = useState('');

  // Refs for GSAP
  const containerRef = useRef<HTMLDivElement>(null);
  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchLandingData = async () => {
      try {
        const res = await api.get('/landing/data');
        setData(res.data);
      } catch (error) {
        console.error('Error loading landing data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLandingData();
  }, []);

  // GSAP Animations setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Reveal Timeline
      const tl = gsap.timeline();
      if (heroBadgeRef.current) {
        tl.from(heroBadgeRef.current, {
          opacity: 0,
          scale: 0.8,
          duration: 0.8,
          ease: 'power3.out',
        });
      }
      if (heroTitleRef.current) {
        tl.from(
          heroTitleRef.current,
          {
            y: 90,
            opacity: 0,
            duration: 1.3,
            ease: 'power4.out',
          },
          '-=0.4'
        );
      }
      if (heroSubtitleRef.current) {
        tl.from(
          heroSubtitleRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.7'
        );
      }

      // 2. Chapter & Section ScrollReveal Trigger
      const revealSections = gsap.utils.toArray('.gsap-reveal-section');
      revealSections.forEach((section: any) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 70 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // 3. Stats Counter Trigger
      if (statsRef.current) {
        gsap.fromTo(
          '.stat-card',
          { scale: 0.85, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [loading]);

  // Fallback Data Arrays
  const announcementsList = data?.announcements && data.announcements.length > 0
    ? data.announcements
    : [
        {
          _id: '1',
          title: 'Campus Hackathon 2026 Registration Open',
          content: 'Join our annual inter-college software and hardware innovation challenge. Cash prizes worth ₹1.5 Lakhs.',
          priority: 'CRITICAL',
          departmentFilter: ['ALL', 'CSE'],
          isPinned: true,
          createdAt: new Date().toISOString(),
          authorName: 'Principal Office',
        },
        {
          _id: '2',
          title: 'Placement Drive: Tier 1 Tech Companies',
          content: 'Registration for upcoming placement rounds for final year B.Com, BCA, and BBA students is now active.',
          priority: 'HIGH',
          departmentFilter: ['ALL', 'Commerce', 'Management'],
          isPinned: true,
          createdAt: new Date().toISOString(),
          authorName: 'Placement Cell',
        },
        {
          _id: '3',
          title: 'Mid-Term Examination Timetable Released',
          content: 'Students can check their subject-wise exam dates, rooms, and invigilator availability from the portal dashboard.',
          priority: 'NORMAL',
          departmentFilter: ['ALL'],
          isPinned: false,
          createdAt: new Date().toISOString(),
          authorName: 'Exam Controller',
        },
      ];

  const filteredAnnouncements = announcementsList.filter((ann) => {
    const matchesSearch =
      ann.title.toLowerCase().includes(announcementSearch.toLowerCase()) ||
      ann.content.toLowerCase().includes(announcementSearch.toLowerCase());
    const matchesDept =
      selectedDeptFilter === 'ALL' ||
      ann.departmentFilter.includes('ALL') ||
      ann.departmentFilter.includes(selectedDeptFilter);
    return matchesSearch && matchesDept;
  });

  const calendarEvents = data?.upcomingEvents && data.upcomingEvents.length > 0
    ? data.upcomingEvents
    : [
        {
          _id: 'e1',
          title: 'Internal Assessment Exams',
          description: 'Comprehensive mid-semester examinations for all undergraduate departments.',
          category: 'EXAM',
          startDate: '2026-08-10',
          location: 'Main Academic Block',
        },
        {
          _id: 'e2',
          title: 'National Commerce & Management Symposium',
          description: 'Guest lectures, paper presentations, and business case competitions.',
          category: 'SYMPOSIUM',
          startDate: '2026-08-18',
          location: 'Auditorium Hall 1',
        },
        {
          _id: 'e3',
          title: 'Inter-College Sports Tournament',
          description: 'Annual basketball, badminton, chess, and football championship.',
          category: 'SPORTS',
          startDate: '2026-08-25',
          location: 'College Sports Complex',
        },
      ];

  const timetableList = [
    {
      period: '09:00 AM - 10:00 AM',
      subject: 'Financial Accounting & ERP',
      teacher: 'Prof. Rajesh Sharma',
      room: 'Room 204',
      section: 'Commerce - Sec A',
      status: 'COMPLETED',
    },
    {
      period: '10:00 AM - 11:00 AM',
      subject: 'Data Structures & Algorithms',
      teacher: 'Dr. Ananya Rao',
      room: 'Lab 3 (CS)',
      section: 'BCA - 4th Sem',
      status: 'ACTIVE',
    },
    {
      period: '11:15 AM - 12:15 PM',
      subject: 'Corporate Governance & Law',
      teacher: 'Dr. Vikramaditya',
      room: 'Room 302',
      section: 'BBA - 6th Sem',
      status: 'NEXT',
    },
    {
      period: '01:00 PM - 02:00 PM',
      subject: 'Digital Marketing & Analytics',
      teacher: 'Prof. Sneha K',
      room: 'Seminar Hall B',
      section: 'Arts & Mgmt',
      status: 'UPCOMING',
    },
  ];

  const filteredTimetable = timetableList.filter((t) => {
    return (
      t.subject.toLowerCase().includes(timetableSearch.toLowerCase()) ||
      t.teacher.toLowerCase().includes(timetableSearch.toLowerCase()) ||
      t.section.toLowerCase().includes(timetableSearch.toLowerCase()) ||
      t.room.toLowerCase().includes(timetableSearch.toLowerCase())
    );
  });

  const departmentsList = [
    {
      code: 'CS',
      name: 'Computer Science',
      icon: BookOpen,
      desc: 'Software Engineering, AI, Web Technologies, Data Science, and Computer Applications.',
      students: '850+ Students',
      color: 'from-sky-500/20 to-indigo-500/20 border-sky-400/40 text-sky-400',
    },
    {
      code: 'COM',
      name: 'Commerce',
      icon: Briefcase,
      desc: 'Financial Management, Banking, Auditing, Corporate Accounting, and Business Taxation.',
      students: '1200+ Students',
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-400/40 text-emerald-400',
    },
    {
      code: 'MGMT',
      name: 'Management',
      icon: Users,
      desc: 'Business Administration, HR, Operations, Strategy, Marketing, and Entrepreneurship.',
      students: '750+ Students',
      color: 'from-purple-500/20 to-pink-500/20 border-purple-400/40 text-purple-400',
    },
    {
      code: 'ARTS',
      name: 'Arts',
      icon: Globe,
      desc: 'Humanities, Journalism, Literature, Economics, and Social Sciences.',
      students: '600+ Students',
      color: 'from-amber-500/20 to-orange-500/20 border-amber-400/40 text-amber-400',
    },
  ];

  const achievementsList = [
    {
      title: 'Hackathons',
      icon: Flame,
      stat: '28+ Awards',
      desc: '1st Place in National Smart India Hackathon & Regional Tech Sprints.',
    },
    {
      title: 'Sports',
      icon: Trophy,
      stat: '15 State Trophies',
      desc: 'University Champions in Cricket, Badminton, and Chess.',
    },
    {
      title: 'Placements',
      icon: Briefcase,
      stat: '96.8% Placed',
      desc: 'Top recruiters including Infosys, TCS, Deloitte, Wipro, and Accenture.',
    },
    {
      title: 'Research',
      icon: Award,
      stat: '140+ Publications',
      desc: 'Peer-reviewed research articles in international journals & conferences.',
    },
    {
      title: 'Competitions',
      icon: Star,
      stat: '45+ Gold Medals',
      desc: 'Excellence across Inter-College debates, fests, and case studies.',
    },
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#030509] text-slate-100 overflow-hidden aurora-bg bg-grid-pattern selection:bg-sky-500/30 selection:text-sky-200">
      {/* Ambient background lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-sky-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[35%] right-0 w-[700px] h-[700px] bg-purple-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-[65%] left-0 w-[700px] h-[700px] bg-indigo-500/10 rounded-full blur-[180px] pointer-events-none" />

      {/* ========================================================= */}
      {/* 1. CINEMATIC LANDING & KEYNOTE HERO                       */}
      {/* ========================================================= */}
      <section id="home" className="relative pt-36 pb-24 md:pt-48 md:pb-36 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center justify-center min-h-[85vh]">
        {/* Subtle Ambient Particles & Logo Badge */}
        <div ref={heroBadgeRef} className="mb-8">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-panel border border-sky-400/30 text-xs font-mono tracking-widest text-sky-300 shadow-glow-cyan uppercase">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>SESHADRIPURAM INSTITUTE OF COMMERCE AND MANAGEMENT</span>
          </div>
        </div>

        {/* MASSIVE APPLE KEYNOTE TYPOGRAPHY */}
        <h1 ref={heroTitleRef} className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white leading-none uppercase">
          NEXT-GENERATION <br />
          <span className="gradient-text">INTELLIGENCE</span>
        </h1>

        {/* Subtitle & Tagline */}
        <div ref={heroSubtitleRef} className="mt-8 space-y-4 max-w-3xl mx-auto">
          <div className="text-xl sm:text-2xl font-bold tracking-wide text-sky-400 flex items-center justify-center gap-2">
            <span>CampusOS</span>
            <span className="text-slate-500 font-normal">•</span>
            <span className="text-slate-300 font-light italic">The AI Operating System for Modern Campuses</span>
          </div>

          <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
            One Campus. One Intelligence. Infinite Possibilities.
          </p>

          <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto pt-2">
            Empowering Education Through Technology. A modern platform that connects students, teachers, and administrators through intelligent academic management, real-time announcements, dynamic timetable generation, activity tracking, and campus collaboration.
          </p>

          {/* Magnetic CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-5 pt-8">
            <MagneticButton
              onClick={() => openAuthModal('login')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-black text-base shadow-glow-cyan flex items-center gap-3 transition-all hover:scale-105"
            >
              <ShieldCheck className="w-5 h-5 text-white" /> Enter Campus <ArrowRight className="w-5 h-5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                const el = document.getElementById('chapter1');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 rounded-2xl glass-panel-interactive text-white font-semibold text-base flex items-center gap-2 border-white/20 hover:scale-105"
            >
              <Zap className="w-5 h-5 text-sky-400" /> Explore
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. STORYTELLING CHAPTERS                                 */}
      {/* ========================================================= */}

      {/* CHAPTER 01: CONNECTED */}
      <section id="chapter1" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">CHAPTER 01</span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              CONNECTED.
            </h2>
            <p className="text-lg text-slate-300 font-light leading-relaxed">
              Every announcement. Every classroom. Every department. Every event. Connected.
            </p>
            <div className="pt-4 flex items-center gap-6 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-2"><Radio className="w-4 h-4 text-sky-400 animate-pulse" /> Live Pulse Stream</span>
              <span className="flex items-center gap-2"><Share2 className="w-4 h-4 text-purple-400" /> Instant Dispatch</span>
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-white/10 bg-slate-950/60 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-3">
              <span className="flex items-center gap-2 font-mono text-sky-400"><Bell className="w-4 h-4" /> Live Notice Sync</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">CONNECTED</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 space-y-2 border border-white/10">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold text-[10px]">CRITICAL</span>
                <span className="text-slate-400 text-[10px]">Just Now</span>
              </div>
              <h4 className="text-sm font-bold text-white">Campus Hackathon 2026 Keynote Announced</h4>
              <p className="text-xs text-slate-400">Inter-college tech sprint registrations are officially active.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02: INTELLIGENT */}
      <section className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 lg:order-2 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">CHAPTER 02</span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              INTELLIGENT.
            </h2>
            <p className="text-lg text-slate-300 font-light leading-relaxed">
              AI-powered scheduling. Real-time updates. Academic insights. Instant communication.
            </p>
            <div className="pt-4 flex items-center gap-6 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-2"><Cpu className="w-4 h-4 text-purple-400" /> Zero Collision Engine</span>
              <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-sky-400" /> NOVA Assistant</span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1 glass-panel rounded-3xl p-6 border border-white/10 bg-slate-950/60 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-3">
              <span className="flex items-center gap-2 font-mono text-purple-400"><Cpu className="w-4 h-4" /> AI Engine Telemetry</span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold text-[10px]">0 CONFLICTS</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 space-y-2 border border-white/10">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-400" /> NOVA Optimization Status
              </h4>
              <p className="text-xs text-slate-400">Automated timetable generator parsed 185 faculty profiles and 3,500 student schedules with zero room overlaps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: ORGANIZED */}
      <section className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">CHAPTER 03</span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              ORGANIZED.
            </h2>
            <p className="text-lg text-slate-300 font-light leading-relaxed">
              Today's timetable. Teacher availability. Smart calendar. Everything synchronized.
            </p>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-white/10 bg-slate-950/60 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/10 pb-3">
              <span className="flex items-center gap-2 font-mono text-emerald-400"><Clock className="w-4 h-4" /> Live Period Tracker</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">ACTIVE PERIOD</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
              <div className="text-[10px] font-mono text-emerald-300 font-bold">10:00 AM - 11:00 AM • ACTIVE</div>
              <h4 className="text-sm font-bold text-white">Data Structures & Algorithms</h4>
              <p className="text-xs text-slate-300">Dr. Ananya Rao • Lab 3 (CS)</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 04: COLLABORATIVE */}
      <section className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 lg:order-2 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">CHAPTER 04</span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              COLLABORATIVE.
            </h2>
            <p className="text-lg text-slate-300 font-light leading-relaxed">
              Students. Faculty. Administration. Working together.
            </p>
          </div>

          <div className="lg:col-span-6 lg:order-1 glass-panel rounded-3xl p-6 border border-white/10 bg-slate-950/60 grid grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-white/5">
              <GraduationCap className="w-6 h-6 text-sky-400 mx-auto mb-2" />
              <h5 className="text-xs font-bold text-white">Students</h5>
              <span className="text-[10px] text-slate-400">Workspace</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <Users className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <h5 className="text-xs font-bold text-white">Faculty</h5>
              <span className="text-[10px] text-slate-400">Workspace</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <ShieldCheck className="w-6 h-6 text-amber-400 mx-auto mb-2" />
              <h5 className="text-xs font-bold text-white">Admin</h5>
              <span className="text-[10px] text-slate-400">Command Center</span>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 05: FUTURE READY */}
      <section className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">CHAPTER 05</span>
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              FUTURE READY.
            </h2>
            <p className="text-lg text-slate-300 font-light leading-relaxed">
              Innovation. Research. Placements. Hackathons. Technology.
            </p>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-white/10 bg-slate-950/60 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 space-y-1">
              <Flame className="w-5 h-5 text-amber-400" />
              <h5 className="text-sm font-bold text-white">Hackathons</h5>
              <p className="text-xs text-slate-400">28+ National Trophies</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 space-y-1">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <h5 className="text-sm font-bold text-white">Placements</h5>
              <p className="text-xs text-slate-400">96.8% Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. ANIMATED STATISTICS SECTION                            */}
      {/* ========================================================= */}
      <section ref={statsRef} className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 border border-white/10 relative overflow-hidden bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            <div className="stat-card space-y-2">
              <div className="text-3xl sm:text-5xl font-black text-white gradient-text">
                {data?.stats.totalStudents || 3500}+
              </div>
              <div className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
                Students
              </div>
            </div>

            <div className="stat-card space-y-2">
              <div className="text-3xl sm:text-5xl font-black text-white gradient-text">
                {data?.stats.totalTeachers || 180}+
              </div>
              <div className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
                Faculty
              </div>
            </div>

            <div className="stat-card space-y-2">
              <div className="text-3xl sm:text-5xl font-black text-white gradient-text">
                4
              </div>
              <div className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
                Departments
              </div>
            </div>

            <div className="stat-card space-y-2">
              <div className="text-3xl sm:text-5xl font-black text-white gradient-text">
                96.8%
              </div>
              <div className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
                Placements
              </div>
            </div>

            <div className="stat-card space-y-2 col-span-2 md:col-span-1">
              <div className="text-3xl sm:text-5xl font-black text-white gradient-text">
                140+
              </div>
              <div className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
                Research
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. CAMPUS PULSE (ANNOUNCEMENTS)                           */}
      {/* ========================================================= */}
      <section id="announcements" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400 tracking-wider uppercase mb-2">
              <Radio className="w-4 h-4 animate-pulse" /> Live Telemetry
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Campus <span className="gradient-text">Pulse</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Stay updated with all college notices, academic updates, workshops, events, placement drives and important information.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search Campus Pulse..."
                value={announcementSearch}
                onChange={(e) => setAnnouncementSearch(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl glass-input text-xs w-48 sm:w-64"
              />
            </div>
            <select
              value={selectedDeptFilter}
              onChange={(e) => setSelectedDeptFilter(e.target.value)}
              className="px-3 py-2 rounded-xl glass-input text-xs bg-slate-900"
            >
              <option value="ALL">All Departments</option>
              <option value="CSE">CSE / IT</option>
              <option value="Commerce">Commerce</option>
              <option value="Management">Management</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredAnnouncements.map((ann) => (
            <motion.div
              key={ann._id}
              whileHover={{ y: -6 }}
              className="glass-panel-interactive rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between"
            >
              {ann.isPinned && (
                <div className="absolute top-5 right-5 text-amber-400" title="Pinned Notice">
                  <Pin className="w-4 h-4 fill-amber-400" />
                </div>
              )}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      ann.priority === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                        : ann.priority === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-sky-500/20 text-sky-400 border border-sky-500/40'
                    }`}
                  >
                    {ann.priority}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {new Date(ann.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{ann.title}</h3>
                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{ann.content}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>By {ann.authorName}</span>
                <button
                  onClick={() => openAuthModal('login')}
                  className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  View Details <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. ACADEMIC TIMELINE (CALENDAR)                           */}
      {/* ========================================================= */}
      <section id="calendar" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-bold text-purple-400 tracking-wider uppercase mb-2">
            <CalendarIcon className="w-4 h-4" /> Academic Timeline
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Academic <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-2xl">
            View upcoming college activities, internal exams, holidays, seminars, hackathons, placement drives and workshops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {calendarEvents.map((evt) => (
            <div key={evt._id} className="glass-panel rounded-3xl p-6 space-y-4 border-l-4 border-l-purple-500 hover:border-l-sky-400 transition-all">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                  {evt.category}
                </span>
                <span className="text-slate-400 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  {evt.startDate}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{evt.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{evt.description}</p>

              <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400" /> {evt.location}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. TIMETABLE LIVE TIMELINE                                */}
      {/* ========================================================= */}
      <section id="timetable" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 tracking-wider uppercase mb-2">
              <Clock className="w-4 h-4" /> Live Synchronized Matrix
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Today's <span className="gradient-text">Timetable</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              View today's classes and teacher availability in real time.
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search subject, teacher, section, room..."
              value={timetableSearch}
              onChange={(e) => setTimetableSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl glass-input text-xs w-64 sm:w-80"
            />
          </div>
        </div>

        {/* Live Timeline Display */}
        <div className="space-y-4">
          {filteredTimetable.map((slot, idx) => (
            <div
              key={idx}
              className={`glass-panel p-5 rounded-3xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                slot.status === 'ACTIVE'
                  ? 'border-emerald-500/50 bg-emerald-950/20 shadow-glow-cyan ring-1 ring-emerald-500/30'
                  : slot.status === 'NEXT'
                  ? 'border-sky-500/40 bg-sky-950/10'
                  : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-sky-400 shrink-0">
                  P{idx + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-white">{slot.subject}</h4>
                    {slot.status === 'ACTIVE' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] animate-pulse border border-emerald-500/40">
                        NOW LIVE
                      </span>
                    )}
                    {slot.status === 'NEXT' && (
                      <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold text-[10px]">
                        NEXT PERIOD
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {slot.teacher} • <span className="text-sky-300 font-semibold">{slot.section}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-200">
                  {slot.room}
                </span>
                <span className="text-sky-400 font-bold">{slot.period}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. DEPARTMENTS SECTION                                    */}
      {/* ========================================================= */}
      <section id="departments" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel text-xs text-sky-400 font-semibold">
            <Building2 className="w-4 h-4" /> Academic Wings
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Explore <span className="gradient-text">Departments</span>
          </h2>
          <p className="text-slate-400 text-sm">
            Fostering academic excellence across core disciplines with state-of-the-art infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departmentsList.map((dept) => {
            const Icon = dept.icon;
            return (
              <div
                key={dept.code}
                className="glass-panel-interactive rounded-3xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dept.color} border flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{dept.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{dept.desc}</p>
                </div>

                <div className="pt-4 border-t border-white/10 text-xs font-semibold text-sky-400">
                  {dept.students}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. ACHIEVEMENTS SECTION                                   */}
      {/* ========================================================= */}
      <section id="achievements" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel text-xs text-amber-400 font-semibold">
            <Trophy className="w-4 h-4" /> Institution Excellence
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Student <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-slate-400 text-sm">
            Celebrating excellence across Hackathons, Sports, Placements, Research, and National Competitions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsList.map((ach, idx) => {
            const Icon = ach.icon;
            return (
              <div key={idx} className="glass-panel rounded-3xl p-6 space-y-3 border border-white/10 hover:border-amber-400/50 transition-all">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">
                    {ach.stat}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{ach.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{ach.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. CAMPUS LIFE GALLERY                                    */}
      {/* ========================================================= */}
      <section id="gallery" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel text-xs text-indigo-400 font-semibold">
            <ImageIcon className="w-4 h-4" /> Photo Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Campus <span className="gradient-text">Life</span>
          </h2>
          <p className="text-slate-400 text-sm">
            Experience vibrant student activities, seminars, sports matches, and cultural festivals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { title: 'Annual Cultural Fest', tag: 'Events', img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=600&auto=format&fit=crop' },
            { title: 'Robotics & AI Lab', tag: 'Innovation', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop' },
            { title: 'Central Library Hall', tag: 'Academic', img: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600&auto=format&fit=crop' },
            { title: 'Placement Conclave', tag: 'Careers', img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop' },
            { title: 'Sports Arena', tag: 'Athletics', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=600&auto=format&fit=crop' },
            { title: 'Auditorium Symposium', tag: 'Seminars', img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600&auto=format&fit=crop' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="group relative rounded-3xl overflow-hidden glass-panel border border-white/10 h-64 cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-sky-500/30 text-sky-300 font-bold uppercase border border-sky-400/40">
                  {item.tag}
                </span>
                <h4 className="text-base font-bold text-white mt-1">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 10. PRINCIPAL'S MESSAGE SECTION                           */}
      {/* ========================================================= */}
      <section id="principal" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="glass-panel rounded-[36px] p-8 sm:p-14 grid grid-cols-1 md:grid-cols-3 gap-8 items-center border border-white/10">
          <div className="relative mx-auto max-w-xs rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
              alt="Principal"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-center md:text-left">
              <h4 className="text-base font-bold text-white">Principal's Office</h4>
              <p className="text-xs text-sky-400 font-medium">Seshadripuram Institute of Commerce & Mgmt</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="text-xs font-bold text-sky-400 tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Leadership Address
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Principal's Message</h2>
            <p className="text-lg text-slate-200 font-medium leading-relaxed">
              "Welcome to Next-Generation Intelligence."
            </p>
            <p className="text-sm text-slate-300 leading-relaxed italic">
              "Our vision is to transform academic management through innovation, transparency and technology."
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 11. CONTACT US SECTION                                    */}
      {/* ========================================================= */}
      <section id="contact" className="gsap-reveal-section py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="text-xs font-bold text-sky-400 tracking-wider uppercase">Helpdesk & Support</div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">Contact Us</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Have questions regarding admissions, academic calendars, or portal access? Get in touch with our helpdesk.
            </p>

            <div className="space-y-4 pt-2 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-xs uppercase tracking-wider mb-0.5">Address / Location</strong>
                  <span>Seshadripuram Institute of Commerce and Management, Bengaluru, Karnataka</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-xs uppercase tracking-wider mb-0.5">Phone</strong>
                  <span>+91 (080) 2295-5388</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white text-xs uppercase tracking-wider mb-0.5">Email</strong>
                  <span>info@sicm.edu.in</span>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you! Your message has been sent to SICM Helpdesk.');
            }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 border border-white/10"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="rahul@example.com"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Message / Inquiry</label>
              <textarea
                rows={4}
                required
                placeholder="Ask about admissions, departments, or campus facilities..."
                className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
              />
            </div>
            <MagneticButton
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow-cyan cursor-pointer transition-all"
            >
              <Send className="w-4 h-4" /> Send Message
            </MagneticButton>
          </form>
        </div>
      </section>
    </div>
  );
};
