import app from './app.js'; // 1. Import the configured Express app
import connectDB from './config/db.js';

// Get the port from environment variables, with a fallback to 5000
const PORT = process.env.PORT || 5000;

// A function to start the server
const startServer = async () => {
  try {
    // First, connect to the database
    await connectDB();
    
    // After a successful DB connection, start listening for requests
    app.listen(PORT, () => {
      console.log(`✅ Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();