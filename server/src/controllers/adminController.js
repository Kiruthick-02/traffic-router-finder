import User from '../models/User.js';
// We don't have a TrafficData model yet, so we'll comment this out for now
// import TrafficData from '../models/TrafficData.js';

/**
 * @desc    Get all users (for admins)
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching users.' });
  }
};

/**
 * @desc    Get all traffic data (for admins) - MOCKED
 * @route   GET /api/admin/traffic
 * @access  Private/Admin
 */
export const getTrafficData = async (req, res) => {
  // Since we don't have the TrafficData model fully implemented,
  // we'll send back a success message with mock data.
  console.log("Admin requested traffic data.");
  res.status(200).json([
    { roadId: "NH44-A", congestionLevel: "low", accidents: 0 },
    { roadId: "SH12-B", congestionLevel: "high", accidents: 1 },
  ]);
};

/**
 * @desc    Update traffic data (for admins) - MOCKED
 * @route   POST /api/admin/traffic/update
 * @access  Private/Admin
 */
export const updateTrafficData = async (req, res) => {
  const { roadId, congestionLevel } = req.body;
  console.log("Admin updated traffic data for:", { roadId, congestionLevel });
  // Send back a success message confirming the action
  res.status(200).json({ message: `Traffic data for ${roadId} updated successfully.` });
};