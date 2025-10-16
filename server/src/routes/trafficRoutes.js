import express from 'express';
import { trafficController } from '../controllers/trafficController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply authentication and admin authorization to all routes in this file
router.use(protect, admin);

// GET /api/traffic - Fetches all current traffic data
router.get('/', trafficController.getAllTraffic);

// POST /api/traffic/update - Creates or updates a traffic entry
router.post('/update', trafficController.updateTraffic);

// DELETE /api/traffic/:roadId - Deletes a traffic entry
router.delete('/:roadId', trafficController.deleteTraffic);


export default router;