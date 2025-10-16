import jwt from 'jsonwebtoken';

// The 'res' parameter has been removed as it was not being used.
const generateToken = (userId, userRole) => {
  // Ensure the JWT_SECRET is available, otherwise the app cannot function securely.
  if (!process.env.JWT_SECRET) {
    // Throwing an error here will crash the server, which is the correct behavior
    // for a critical configuration issue. This is caught by the controller's try/catch.
    throw new Error('FATAL: JWT_SECRET is not defined in environment variables.');
  }

  // Create the token payload, including the user's role for admin checks
  const payload = { 
    id: userId, 
    role: userRole 
  };

  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  return token;
};

export default generateToken;