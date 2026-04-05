const express = require('express');
const { registerUser, loginUser, getProfile, logoutUser } = require('../controllers/authController');
const authenticate = require('../middleware/authMiddleware');
const { validateRegister, validateLogin } = require('../validators/authValidator');

const router = express.Router();

router.post('/register', validateRegister, registerUser);
router.post('/login', validateLogin, loginUser);
router.post('/logout', authenticate, logoutUser);
router.get('/profile', authenticate, getProfile);

module.exports = router;
