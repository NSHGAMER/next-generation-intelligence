import { Schema, model, Document } from 'mongoose';

export interface ISetting extends Document {
  collegeName: string;
  tagline: string;
  logoUrl?: string;
  teacherSecretCode: string;
  theme: 'dark' | 'light' | 'system';
  contactEmail: string;
  contactPhone: string;
  address: string;
  principalName: string;
  principalMessage: string;
  principalImage?: string;
  updatedAt: Date;
}

const SettingSchema = new Schema<ISetting>(
  {
    collegeName: { type: String, default: 'Next-Generation Intelligence Institute of Technology' },
    tagline: { type: String, default: 'Empowering Education Through Technology' },
    logoUrl: { type: String, default: '' },
    teacherSecretCode: { type: String, default: 'TEACHER2026' },
    theme: { type: String, enum: ['dark', 'light', 'system'], default: 'dark' },
    contactEmail: { type: String, default: 'contact@nextgen.edu' },
    contactPhone: { type: String, default: '+1 (800) 555-NEXT' },
    address: { type: String, default: 'Innovation Campus, Cyber Heights, Tech City' },
    principalName: { type: String, default: 'Dr. Evelyn Vance, Ph.D.' },
    principalMessage: { type: String, default: 'Welcome to Next-Generation Intelligence, where academic excellence meets state-of-the-art technological innovation.' },
    principalImage: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Setting = model<ISetting>('Setting', SettingSchema);
