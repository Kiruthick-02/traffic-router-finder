import RouteHistory from '../models/Route.js';

// Controller to get a user's route history
export const getRouteHistory = async (req, res) => {
  try {
    // Finds routes matching the logged-in user's ID from the JWT token
    const history = await RouteHistory.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20);
    res.status(200).json(history);
  } catch (error) {
    console.error("ERROR FETCHING HISTORY:", error);
    res.status(500).json({ message: 'Failed to fetch route history on the server.' });
  }
};

// Controller to save a new route to history
export const saveRouteHistory = async (req, res) => {
  const { source, destination, ETA, distance } = req.body;
  try {
    const newHistoryItem = new RouteHistory({
      userId: req.user.id,
      source,
      destination,
      ETA,
      distance,
    });
    await newHistoryItem.save();
    res.status(201).json({ message: 'Route saved successfully.' });
  } catch (error) {
    console.error("ERROR SAVING HISTORY:", error);
    res.status(400).json({ message: 'Failed to save route history.', error: error.message });
  }
};