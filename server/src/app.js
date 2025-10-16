import express from 'express';
import cors from 'cors';

// --- ROUTE IMPORTS ---
import authRoutes from './routes/authRoutes.js';
import routeRoutes from './routes/routeRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// --- MIDDLEWARE IMPORTS ---
import { notFound, errorHandler } from './middleware/errorHandler.js';

// --- INITIALIZE EXPRESS APP ---
const app = express();

// --- CORE MIDDLEWARE ---
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); // To parse URL-encoded bodies


// --- API ROUTES ---
// Mount the imported route files on their correct base paths.
// This is the "switchboard" for your API.
app.use('/api/auth', authRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/admin', adminRoutes);


// --- HEALTH CHECK ROUTE ---
// A simple endpoint to verify that the server is running.
app.get('/api/health', (req, res) => {
  res.status(200).send('Server is running and healthy!');
});


// --- ERROR HANDLING MIDDLEWARE (MUST BE LAST) ---
app.use(notFound); // Catches requests to non-existent routes
app.use(errorHandler); // Catches all other errors


// --- EXPORT THE APP ---
// Export the configured app instance to be used by server.js.
export default app;