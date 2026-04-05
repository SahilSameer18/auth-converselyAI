const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const { findUserById } = require('../models/postgres/userModel');

dotenv.config();

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log('Auth Header received:', authHeader);
  
  if (!authHeader || !authHeader.toLowerCase().startsWith('bearer ')) {
    return res.status(401).json({ message: 'Authorization token missing or malformed' });
  }

  const token = authHeader.split(/\s+/)[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await findUserById(payload.userId);

    if (!user) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = authenticate;
