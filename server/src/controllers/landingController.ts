import { Request, Response } from 'express';
import { Announcement } from '../models/Announcement';
import { CalendarEvent } from '../models/CalendarEvent';
import { Setting } from '../models/Setting';
import { User } from '../models/User';

export const getLandingData = async (_req: Request, res: Response) => {
  try {
    const setting = (await Setting.findOne()) || {
      collegeName: 'Next-Generation Intelligence Institute of Technology',
      tagline: 'Empowering Education Through Technology',
      principalName: 'Dr. Evelyn Vance, Ph.D.',
      principalMessage:
        'Welcome to Next-Generation Intelligence. We are dedicated to providing cutting-edge education, fostering research, and nurturing the leaders of tomorrow.',
      principalImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop',
    };

    const announcements = await Announcement.find()
      .sort({ isPinned: -1, createdAt: -1 })
      .limit(6);

    const upcomingEvents = await CalendarEvent.find({ startDate: { $gte: new Date() } })
      .sort({ startDate: 1 })
      .limit(4);

    const studentCount = await User.countDocuments({ role: 'STUDENT' });
    const teacherCount = await User.countDocuments({ role: 'TEACHER' });

    const fallbackAnnouncements = announcements.length
      ? announcements
      : [
          {
            _id: 'ann-1',
            title: '🎓 Annual International AI & Quantum Computing Symposium 2026',
            content: 'Register for the premier keynote session featuring research leaders from MIT, DeepMind, and Stanford.',
            priority: 'HIGH',
            departmentFilter: ['ALL'],
            authorName: 'Academic Affairs',
            isPinned: true,
            createdAt: new Date(),
          },
          {
            _id: 'ann-2',
            title: '🚀 National Inter-College Hackathon — Code-Nexus 2026',
            content: 'Over $50,000 in prizes. Submit your project proposals by the end of this month.',
            priority: 'CRITICAL',
            departmentFilter: ['CSE', 'ISE', 'ECE'],
            authorName: 'Innovation Hub',
            isPinned: true,
            createdAt: new Date(),
          },
          {
            _id: 'ann-3',
            title: '📅 End Semester Laboratory Examination Schedule Released',
            content: 'Check your student dashboard for individual laboratory batch allotments and time slots.',
            priority: 'MEDIUM',
            departmentFilter: ['ALL'],
            authorName: 'Controller of Exams',
            isPinned: false,
            createdAt: new Date(),
          },
        ];

    const fallbackEvents = upcomingEvents.length
      ? upcomingEvents
      : [
          {
            _id: 'evt-1',
            title: 'Global Tech Career Expo & Placement Fair',
            description: 'Over 120 Fortune 500 tech companies visiting campus for direct hiring drives.',
            category: 'PLACEMENT',
            startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
            location: 'Main Convention Center',
          },
          {
            _id: 'evt-2',
            title: 'Mid-Semester Examinations (Spring 2026)',
            description: 'Mid-term written evaluations across all engineering departments.',
            category: 'EXAM',
            startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000),
            location: 'Academic Blocks A, B, C',
          },
          {
            _id: 'evt-3',
            title: 'Cyber Security & Zero Trust Architecture Workshop',
            description: 'Hands-on offensive and defensive cybersecurity training with certified experts.',
            category: 'SEMINAR',
            startDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
            endDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
            location: 'Auditorium Hall 2',
          },
        ];

    const departments = [
      {
        name: 'Computer Science & Engineering',
        code: 'CSE',
        icon: 'Cpu',
        students: 640,
        faculties: 32,
        description: 'Pioneering Artificial Intelligence, Machine Learning, Data Science, and Cloud Architecture.',
      },
      {
        name: 'Information Science & Technology',
        code: 'ISE',
        icon: 'Network',
        students: 480,
        faculties: 24,
        description: 'Focusing on Cybersecurity, Enterprise Software Systems, and Distributed Infrastructure.',
      },
      {
        name: 'Electronics & Communication',
        code: 'ECE',
        icon: 'Radio',
        students: 520,
        faculties: 28,
        description: 'Leading VLSI Design, Embedded Systems, IoT, and Next-Gen Signal Processing.',
      },
      {
        name: 'Artificial Intelligence & Robotics',
        code: 'AIR',
        icon: 'Bot',
        students: 380,
        faculties: 20,
        description: 'Specializing in Autonomous Robotics, Neural Networks, Computer Vision, and Automation.',
      },
      {
        name: 'Mechanical & Mechatronics Engg',
        code: 'MECH',
        icon: 'Cog',
        students: 420,
        faculties: 22,
        description: 'Pioneering Industry 4.0 Smart Manufacturing, Advanced Materials, and Dynamics.',
      },
    ];

    const todayTimetablePreview = [
      {
        period: 'Period 1 (09:00 AM - 10:00 AM)',
        subject: 'Advanced Algorithms & Complexity',
        teacher: 'Dr. Alan Turing',
        room: 'Lab-402',
        section: 'CSE-6A',
      },
      {
        period: 'Period 2 (10:00 AM - 11:00 AM)',
        subject: 'Distributed Systems & Cloud',
        teacher: 'Prof. Leslie Lamport',
        room: 'Auditorium B',
        section: 'CSE-6A',
      },
      {
        period: 'Period 3 (11:15 AM - 12:15 PM)',
        subject: 'Neural Networks & Deep Learning',
        teacher: 'Dr. Geoffrey Hinton',
        room: 'AI Center',
        section: 'AIR-4B',
      },
      {
        period: 'Period 4 (01:15 PM - 02:15 PM)',
        subject: 'Database Systems & Mongo Architecture',
        teacher: 'Prof. Michael Stonebraker',
        room: 'Hall-105',
        section: 'ISE-4A',
      },
    ];

    const stats = {
      totalStudents: studentCount > 0 ? studentCount : 3450,
      totalTeachers: teacherCount > 0 ? teacherCount : 185,
      placementRate: '98.4%',
      researchPapers: '420+',
    };

    return res.status(200).json({
      setting,
      announcements: fallbackAnnouncements,
      upcomingEvents: fallbackEvents,
      departments,
      todayTimetablePreview,
      stats,
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Error loading landing page data' });
  }
};
