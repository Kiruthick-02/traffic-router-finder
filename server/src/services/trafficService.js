import TrafficData from '../models/TrafficData.js';

/**
 * Retrieves all traffic data entries from the database.
 * @returns {Promise<Array>} A promise that resolves to an array of traffic data documents.
 */
const getAllTrafficData = async () => {
  return await TrafficData.find({}).sort({ lastUpdated: -1 });
};

/**
 * Finds a specific traffic data entry by its roadId.
 * @param {string} roadId - The unique identifier for the road.
 * @returns {Promise<Object|null>} A promise that resolves to the traffic data document or null if not found.
 */
const getTrafficDataByRoadId = async (roadId) => {
  return await TrafficData.findOne({ roadId });
};

/**
 * Creates or updates a traffic data entry.
 * If an entry with the given roadId exists, it will be updated.
 * Otherwise, a new entry will be created.
 * @param {object} data - The traffic data to save.
 * @param {string} data.roadId - The unique identifier for the road.
 * @param {string} data.congestionLevel - The level of congestion ('low', 'medium', 'high', 'blocked').
 * @param {number} [data.accidents=0] - The number of reported accidents.
 * @returns {Promise<Object>} A promise that resolves to the newly created or updated document.
 */
const updateOrCreateTrafficData = async (data) => {
  const { roadId, congestionLevel, accidents } = data;

  const trafficEntry = await TrafficData.findOneAndUpdate(
    { roadId }, // Find a document with this roadId
    {
      $set: {
        congestionLevel,
        accidents,
        lastUpdated: new Date(),
      },
    },
    {
      new: true,    // Return the modified document rather than the original
      upsert: true, // Create a new document if one doesn't exist
      runValidators: true, // Ensure the update respects the schema rules
    }
  );

  return trafficEntry;
};

/**
 * Deletes a traffic data entry by its roadId.
 * @param {string} roadId - The unique identifier for the road to delete.
 * @returns {Promise<Object>} A promise that resolves to the result of the delete operation.
 */
const deleteTrafficDataByRoadId = async (roadId) => {
    const result = await TrafficData.deleteOne({ roadId });
    if (result.deletedCount === 0) {
        throw new Error('No traffic data found with the specified roadId to delete.');
    }
    return result;
};


export const trafficService = {
  getAllTrafficData,
  getTrafficDataByRoadId,
  updateOrCreateTrafficData,
  deleteTrafficDataByRoadId,
};