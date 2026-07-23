import { Schema, model, Document, Types } from 'mongoose';

export type PriorityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface IAnnouncement extends Document {
  title: string;
  content: string;
  priority: PriorityLevel;
  departmentFilter: string[]; // e.g. ['ALL'] or ['CSE', 'ECE']
  author: Types.ObjectId;
  authorName: string;
  authorRole: 'ADMIN' | 'TEACHER';
  attachments: { name: string; url: string; fileType: string }[];
  isPinned: boolean;
  expiryDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
    departmentFilter: [{ type: String, default: 'ALL' }],
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, enum: ['ADMIN', 'TEACHER'], required: true },
    attachments: [
      {
        name: { type: String },
        url: { type: String },
        fileType: { type: String },
      },
    ],
    isPinned: { type: Boolean, default: false },
    expiryDate: { type: Date },
  },
  { timestamps: true }
);

export const Announcement = model<IAnnouncement>('Announcement', AnnouncementSchema);
