import express from 'express';
// Ensure both functions are imported from the controller
import { getRouteHistory, saveRouteHistory } from '../controllers/routeController.js';
// This middleware is the gatekeeper
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// This line applies the 'protect' middleware to ALL routes defined in this file.
// No one can access /history without a valid token.
router.use(protect);

// **CRITICAL LINE:** This tells Express: "When you get a GET request for '/history',
// run the getRouteHistory function."
router.get('/history', getRouteHistory);

// This handles saving a new route to history
router.post('/history', saveRouteHistory);

export default router;