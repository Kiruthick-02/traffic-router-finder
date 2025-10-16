import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';

const router = express.Router();

// This line maps the '/register' sub-path to the registerUser controller.
// The full path will be /api/auth/register
router.post('/register', registerUser);

// This line maps the '/login' sub-path to the loginUser controller.
// The full path will be /api/auth/login
router.post('/login', loginUser);

export default router;