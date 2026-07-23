import { z } from 'zod';

export const StudentSignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  usn: z.string().min(3, 'USN is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be valid'),
  department: z.string().min(2, 'Department is required'),
  course: z.string().min(2, 'Course is required'),
  year: z.string().min(1, 'Year is required'),
  semester: z.string().min(1, 'Semester is required'),
  section: z.string().min(1, 'Section is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const TeacherSignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be valid'),
  department: z.string().min(2, 'Department is required'),
  subjects: z.array(z.string()).min(1, 'At least one subject is required'),
  secretCode: z.string().min(1, 'Secret Code is required to register as Teacher'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const VerifyOTPSchema = z.object({
  email: z.string().email('Invalid email address'),
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const ResetPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
  otp: z.string().length(6, 'OTP must be 6 digits'),
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
});
