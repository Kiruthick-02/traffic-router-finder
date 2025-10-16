import jwt from 'jsonwebtoken';
import config from '../config/env.js';

const generateToken = (id, email, role) => {
  return jwt.sign({ id, email, role }, config.jwtSecret, {
    expiresIn: '1d', // Token expires in 1 day
  });
};

export default generateToken;