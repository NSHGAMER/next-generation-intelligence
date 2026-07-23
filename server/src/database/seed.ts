import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { Setting } from '../models/Setting';

export const seedInitialData = async (): Promise<void> => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@nextgen.edu';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await User.create({
        name: 'Master System Administrator',
        email: adminEmail,
        password: hashedPassword,
        role: 'ADMIN',
        isVerified: true,
        status: 'ACTIVE',
        department: 'ADMINISTRATION',
      });
      console.log(`[Database Seed] Created default Admin account: ${adminEmail}`);
    }

    const existingSetting = await Setting.findOne();
    if (!existingSetting) {
      await Setting.create({
        collegeName: 'Next-Generation Intelligence Institute of Technology',
        tagline: 'Empowering Education Through Technology',
        teacherSecretCode: process.env.TEACHER_SECRET_CODE || 'TEACHER2026',
        theme: 'dark',
      });
      console.log(`[Database Seed] Initialized default College Settings with Secret Code.`);
    }
  } catch (error) {
    console.error('[Database Seed] Error seeding data:', error);
  }
};
