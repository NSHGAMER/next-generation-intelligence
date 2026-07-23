export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  
  // Student fields
  usn?: string;
  department?: string;
  course?: string;
  year?: string;
  semester?: string;
  section?: string;
  
  // Teacher fields
  subjects?: string[];
  
  isVerified: boolean;
  status: 'ACTIVE' | 'PENDING' | 'BLOCKED';
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
  requireOTP?: boolean;
  email?: string;
}

export interface StudentSignupPayload {
  name: string;
  usn: string;
  email: string;
  phone: string;
  department: string;
  course: string;
  year: string;
  semester: string;
  section: string;
  password: string;
}

export interface TeacherSignupPayload {
  name: string;
  email: string;
  phone: string;
  department: string;
  subjects: string[];
  secretCode: string;
  password: string;
}
