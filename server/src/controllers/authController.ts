import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { Setting } from '../models/Setting';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { sendOTPEmail } from '../utils/nodemailer';
import {
  StudentSignupSchema,
  TeacherSignupSchema,
  LoginSchema,
  VerifyOTPSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
} from '../validators/authValidator';
import { AuthenticatedRequest } from '../middleware/auth';

const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const registerStudent = async (req: Request, res: Response) => {
  try {
    const validatedData = StudentSignupSchema.parse(req.body);

    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);
    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const student = await User.create({
      ...validatedData,
      role: 'STUDENT',
      password: hashedPassword,
      isVerified: false,
      otp,
      otpExpires,
      status: 'ACTIVE',
    });

    await sendOTPEmail(student.email, otp, student.name);

    return res.status(201).json({
      message: 'Student account registered successfully. Verification OTP sent to email.',
      email: student.email,
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const registerTeacher = async (req: Request, res: Response) => {
  try {
    const validatedData = TeacherSignupSchema.parse(req.body);

    // Verify Teacher Secret Code
    const setting = await Setting.findOne();
    const activeSecret = setting?.teacherSecretCode || process.env.TEACHER_SECRET_CODE || 'TEACHER2026';

    if (validatedData.secretCode !== activeSecret) {
      return res.status(403).json({ message: 'Invalid Admin Secret Code for Teacher Signup.' });
    }

    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);
    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

    const teacher = await User.create({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      department: validatedData.department,
      subjects: validatedData.subjects,
      role: 'TEACHER',
      password: hashedPassword,
      isVerified: false,
      otp,
      otpExpires,
      status: 'ACTIVE',
    });

    await sendOTPEmail(teacher.email, otp, teacher.name);

    return res.status(201).json({
      message: 'Teacher account registered successfully. Verification OTP sent to email.',
      email: teacher.email,
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = LoginSchema.parse(req.body);

    const user = await User.findOne({ email: validatedData.email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials. User not found.' });
    }

    const isMatch = await bcrypt.compare(validatedData.password, user.password || '');
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials. Password incorrect.' });
    }

    if (!user.isVerified && user.role !== 'ADMIN') {
      const otp = generateOTP();
      user.otp = otp;
      user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      await user.save();
      await sendOTPEmail(user.email, otp, user.name);

      return res.status(403).json({
        message: 'Account not verified. Verification OTP sent to your email.',
        requireOTP: true,
        email: user.email,
      });
    }

    if (user.status === 'BLOCKED') {
      return res.status(403).json({ message: 'Your account has been deactivated by Admin.' });
    }

    const payload = { userId: user._id.toString(), email: user.email, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refreshToken = refreshToken;
    await user.save();

    return res.status(200).json({
      message: 'Login successful.',
      accessToken,
      refreshToken,
      user,
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { email, otp } = VerifyOTPSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (user.otp !== otp || !user.otpExpires || user.otpExpires < new Date()) {
      return res.status(400).json({ message: 'Invalid or expired OTP verification code.' });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;

    const payload = { userId: user._id.toString(), email: user.email, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.refreshToken = refreshToken;
    await user.save();

    return res.status(200).json({
      message: 'Email verified successfully.',
      accessToken,
      refreshToken,
      user,
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = ForgotPasswordSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(200).json({ message: 'If an account exists, a password reset OTP has been sent.' });
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOTPEmail(user.email, otp, user.name);

    return res.status(200).json({
      message: 'Password reset OTP sent to your email.',
      email: user.email,
    });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { email, otp, newPassword } = ResetPasswordSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (user.otp !== otp || !user.otpExpires || user.otpExpires < new Date()) {
      return res.status(400).json({ message: 'Invalid or expired OTP code.' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    return res.status(200).json({ message: 'Password reset successful. You can now login.' });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors[0].message });
    }
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const getMe = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.userId);
    if (!user) {
      return res.status(404).json({ message: 'User profile not found.' });
    }
    return res.status(200).json({ user });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
};

export const handleRefreshToken = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(401).json({ message: 'Refresh token required.' });
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.userId);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: 'Invalid refresh token.' });
    }

    const payload = { userId: user._id.toString(), email: user.email, role: user.role };
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    user.refreshToken = newRefreshToken;
    await user.save();

    return res.status(200).json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error: any) {
    return res.status(403).json({ message: 'Expired or invalid refresh token.' });
  }
};
