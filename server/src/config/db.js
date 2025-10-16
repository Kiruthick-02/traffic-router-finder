import mongoose from 'mongoose';
import config from './env.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoURI);
    console.log('MongoDB Connected...');
    await seedAdminUser();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

// Seed an admin user on initial connection if one doesn't exist
const seedAdminUser = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(config.admin.password, salt);

      const adminUser = new User({
        username: 'admin',
        email: config.admin.email,
        password: hashedPassword, // Changed from passwordHash to password
        role: 'admin',
      });

      await adminUser.save();
      console.log('Admin user seeded successfully.');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error.message);
  }
};

export default connectDB;