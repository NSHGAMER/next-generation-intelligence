import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nextgen_college';
    await mongoose.connect(connStr);
    console.log(`[Database] MongoDB Connected to ${mongoose.connection.host}`);
  } catch (error) {
    console.error('[Database] MongoDB Connection Error:', error);
    // Graceful fallback logging without halting application process if offline
  }
};
