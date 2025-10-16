// Middleware for handling requests to non-existent routes (404).
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // Pass the error to the global error handler
};

// Global error handling middleware.
const errorHandler = (err, req, res, next) => {
  // Sometimes an error might come through with a 200 status code,
  // so we default to 500 if that's the case.
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  console.error("GLOBAL ERROR:", err.message); // Log the error for debugging

  res.json({
    message: err.message,
    // Include the stack trace only in development mode for security.
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

export { notFound, errorHandler };