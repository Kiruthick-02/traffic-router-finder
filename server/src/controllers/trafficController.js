import { trafficService } from '../services/trafficService.js';
import logger from '../utils/logger.js';

/**
 * Handles the request to get all traffic data.
 */
const getAllTraffic = async (req, res) => {
  try {
    const data = await trafficService.getAllTrafficData();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve traffic data.' });
  }
};

/**
 * Handles the request to create or update a traffic data entry.
 */
const updateTraffic = async (req, res) => {
  const { roadId, congestionLevel, accidents } = req.body;

  if (!roadId || !congestionLevel) {
    return res.status(400).json({ message: 'Road ID and congestion level are required.' });
  }

  try {
    const updatedData = await trafficService.updateOrCreateTrafficData({
      roadId,
      congestionLevel,
      accidents,
    });
    
    // Log the admin action
    await logger({
        level: 'info',
        action: `Traffic data updated for roadId: ${roadId}`,
        userId: req.user._id,
        details: { roadId, congestionLevel }
    });

    res.status(201).json(updatedData);
  } catch (error) {
    await logger({
        level: 'error',
        action: `Failed to update traffic data for roadId: ${roadId}`,
        userId: req.user._id,
        details: { error: error.message }
    });
    res.status(400).json({ message: error.message || 'Invalid traffic data provided.' });
  }
};

/**
 * Handles the request to delete a traffic data entry.
 */
const deleteTraffic = async (req, res) => {
    const { roadId } = req.params; // Get roadId from URL parameters, e.g., /api/traffic/road-123

    if (!roadId) {
        return res.status(400).json({ message: 'Road ID is required in the URL.' });
    }

    try {
        await trafficService.deleteTrafficDataByRoadId(roadId);

        await logger({
            level: 'warning',
            action: `Traffic data deleted for roadId: ${roadId}`,
            userId: req.user._id,
        });

        res.status(200).json({ message: `Successfully deleted traffic data for roadId: ${roadId}` });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const trafficController = {
  getAllTraffic,
  updateTraffic,
  deleteTraffic,
};