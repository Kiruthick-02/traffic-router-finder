import express from 'express';
// We are importing all three functions now, which are correctly exported from the controller
import { getAllUsers, getTrafficData, updateTrafficData } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// This middleware line ensures that ONLY authenticated admins can access ANY of the routes below.
router.use(protect, admin);

// Define the specific routes for the admin panel
router.get('/users', getAllUsers);
router.get('/traffic', getTrafficData);
router.post('/traffic/update', updateTrafficData);

export default router;