import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required.'], // Non-null check
    unique: true, // Primary key equivalent
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required.'], // Non-null check
    unique: true, // Uniqueness constraint
    trim: true,
    lowercase: true,
    // Database-level email format validation
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address.'],
  },
  password: {
    type: String,
    required: [true, 'Password is required.'],
    // Database-level password strength validation (minimum length)
    minlength: [8, 'Password must be at least 8 characters long.'],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
}, { timestamps: true });

// Pre-save hook to hash the password before it's stored
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);
export default User;