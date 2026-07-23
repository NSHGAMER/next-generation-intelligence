export * from './auth';

export interface AnnouncementItem {
  _id: string;
  title: string;
  content: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  departmentFilter: string[];
  authorName: string;
  authorRole?: string;
  attachments?: { name: string; url: string; fileType: string }[];
  isPinned: boolean;
  expiryDate?: string;
  createdAt: string;
}

export interface CalendarEventItem {
  _id: string;
  title: string;
  description: string;
  category: 'EXAM' | 'HOLIDAY' | 'SPORTS' | 'HACKATHON' | 'SEMINAR' | 'PLACEMENT' | 'OTHER';
  startDate: string;
  endDate: string;
  departments?: string[];
  location: string;
}

export interface DepartmentItem {
  name: string;
  code: string;
  icon: string;
  students: number;
  faculties: number;
  description: string;
}

export interface TimetablePreviewItem {
  period: string;
  subject: string;
  teacher: string;
  room: string;
  section: string;
}

export interface LandingDataResponse {
  setting: {
    collegeName: string;
    tagline: string;
    principalName: string;
    principalMessage: string;
    principalImage?: string;
  };
  announcements: AnnouncementItem[];
  upcomingEvents: CalendarEventItem[];
  departments: DepartmentItem[];
  todayTimetablePreview: TimetablePreviewItem[];
  stats: {
    totalStudents: number;
    totalTeachers: number;
    placementRate: string;
    researchPapers: string;
  };
}
