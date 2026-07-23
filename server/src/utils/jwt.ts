import jwt from 'jsonwebtoken';
import { UserRole } from '../models/User';

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export const generateAccessToken = (payload: TokenPayload): string => {
  const secret = process.env.JWT_SECRET || 'nextgen_jwt_super_secret_key_2026_production_grade';
  return jwt.sign(payload, secret, { expiresIn: '1d' });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  const secret = process.env.JWT_REFRESH_SECRET || 'nextgen_jwt_refresh_secret_key_2026_production_grade';
  return jwt.sign(payload, secret, { expiresIn: '7d' });
};

export const verifyAccessToken = (token: string): TokenPayload => {
  const secret = process.env.JWT_SECRET || 'nextgen_jwt_super_secret_key_2026_production_grade';
  return jwt.verify(token, secret) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  const secret = process.env.JWT_REFRESH_SECRET || 'nextgen_jwt_refresh_secret_key_2026_production_grade';
  return jwt.verify(token, secret) as TokenPayload;
};
