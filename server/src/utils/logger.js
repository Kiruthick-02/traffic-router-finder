import Log from '../models/Log.js';

// Define log levels
const LOG_LEVELS = {
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
};

/**
 * A simple logger service that logs to the console and saves to the database.
 * @param {object} options
 * @param {string} options.level - The level of the log (info, warning, error).
 * @param {string} options.action - A description of the action being logged.
 * @param {string} [options.userId] - The ID of the user performing the action.
 * @param {object} [options.details] - Any additional data to log.
 */
const logger = async ({ level = LOG_LEVELS.INFO, action, userId, details }) => {
  const timestamp = new Date().toISOString();
  
  // Log to console for real-time monitoring
  console.log(`[${timestamp}] [${level.toUpperCase()}] ${action}`, details || '');

  try {
    // Save the log entry to the database for persistent records
    const logEntry = new Log({
      level,
      action,
      userId,
      details,
    });
    await logEntry.save();
  } catch (error) {
    console.error('Failed to save log to database:', error);
  }
};

export default logger;