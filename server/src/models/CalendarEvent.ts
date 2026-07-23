import { Schema, model, Document } from 'mongoose';

export type EventCategory = 'EXAM' | 'HOLIDAY' | 'SPORTS' | 'HACKATHON' | 'SEMINAR' | 'PLACEMENT' | 'OTHER';

export interface ICalendarEvent extends Document {
  title: string;
  description: string;
  category: EventCategory;
  startDate: Date;
  endDate: Date;
  departments: string[];
  location: string;
  organizer: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CalendarEventSchema = new Schema<ICalendarEvent>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['EXAM', 'HOLIDAY', 'SPORTS', 'HACKATHON', 'SEMINAR', 'PLACEMENT', 'OTHER'],
      default: 'OTHER',
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    departments: [{ type: String, default: 'ALL' }],
    location: { type: String, default: 'Main Campus' },
    organizer: { type: String, default: 'Academic Council' },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CalendarEvent = model<ICalendarEvent>('CalendarEvent', CalendarEventSchema);
