const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const { createUser, findUserByEmail, findUserById } = require('../models/postgres/userModel');

dotenv.config();

const registerUser = async (req, res) => {
  const { email, password } = req.body;

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await createUser(email, hashedPassword);

  res.status(201).json({ message: 'Registration successful', user });
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

  res.json({ token });
};

// logout
const logoutUser = (req, res) => {
  // Invalidate token on client side by instructing it to delete the token
  res.json({ message: 'Logout successful' });
}

const getProfile = async (req, res) => {
  const user = await findUserById(req.user.id);
  res.json({ user });
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  logoutUser
};
