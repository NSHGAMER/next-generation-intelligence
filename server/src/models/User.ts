import { Schema, model, Document } from 'mongoose';

export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  
  // Student Specific
  usn?: string;
  department?: string;
  course?: string;
  year?: string;
  semester?: string;
  section?: string;
  
  // Teacher Specific
  subjects?: string[];
  
  // Auth & Verification
  isVerified: boolean;
  otp?: string;
  otpExpires?: Date;
  refreshToken?: string;
  status: 'ACTIVE' | 'PENDING' | 'BLOCKED';
  
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['ADMIN', 'TEACHER', 'STUDENT'], required: true },
    phone: { type: String, trim: true },
    avatar: { type: String, default: '' },

    // Student fields
    usn: { type: String, trim: true, uppercase: true },
    department: { type: String, trim: true },
    course: { type: String, trim: true },
    year: { type: String, trim: true },
    semester: { type: String, trim: true },
    section: { type: String, trim: true },

    // Teacher fields
    subjects: [{ type: String, trim: true }],

    // Auth verification
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpires: { type: Date },
    refreshToken: { type: String },
    status: { type: String, enum: ['ACTIVE', 'PENDING', 'BLOCKED'], default: 'ACTIVE' },
  },
  {
    timestamps: true,
  }
);

// Remove password and refreshToken when converting to JSON
UserSchema.methods.toJSON = function () {
  const userObject = this.toObject();
  delete userObject.password;
  delete userObject.refreshToken;
  delete userObject.otp;
  delete userObject.otpExpires;
  return userObject;
};

export const User = model<IUser>('User', UserSchema);
