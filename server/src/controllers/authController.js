import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import generateToken from '../utils/generateToken.js';

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res) => {
  console.log('--- Register User endpoint hit ---');
  const { username, email, password } = req.body;
  console.log('Request body:', { username, email, password: '***' });

  if (!username || !email || !password) {
    console.log('Validation failed: Missing fields.');
    return res.status(400).json({ message: 'Please provide all required fields.' });
  }

  try {
    console.log('Checking if user exists...');
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      console.log('User already exists.');
      return res.status(409).json({ message: 'User with this email or username already exists.' });
    }

    console.log('Creating new user...');
    const user = new User({ username, email, password });
    await user.save();
    console.log('User saved to database successfully.');

    const token = generateToken(user._id, user.role);
    console.log('Token generated. Sending success response.');
    res.status(201).json({
      message: 'User registered successfully!',
      token,
    });

  } catch (error) {
    console.error('REGISTER CONTROLLER ERROR:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error during registration.' });
  }
};


/**
 * @desc    Authenticate a user and get a token
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res) => {
  console.log('--- Login User endpoint hit ---');
  const { email, password } = req.body;
  console.log('Request body:', { email, password: '***' });

  if (!email || !password) {
    console.log('Validation failed: Missing fields.');
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    console.log(`Finding user with email: ${email}`);
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      console.log('User found and password matched. Generating token.');
      const token = generateToken(user._id, user.role);
      res.status(200).json({
        message: 'Login successful!',
        token,
      });
    } else {
      console.log('Authentication failed: User not found or password incorrect.');
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
  } catch (error) {
    console.error('LOGIN CONTROLLER ERROR:', error);
    res.status(500).json({ message: 'Server error during login.' });
  }
};