import { Router } from 'express';
import {
  registerStudent,
  registerTeacher,
  login,
  verifyOTP,
  forgotPassword,
  resetPassword,
  getMe,
  handleRefreshToken,
} from '../controllers/authController';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.post('/register-student', registerStudent);
router.post('/register-teacher', registerTeacher);
router.post('/login', login);
router.post('/verify-otp', verifyOTP);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/refresh-token', handleRefreshToken);
router.get('/me', authenticateJWT, getMe);

export default router;
