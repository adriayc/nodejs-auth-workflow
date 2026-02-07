const express = require('express');
//Controllers
const {
  register,
  login,
  logout,
  verifyEmail,
} = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.delete('/logout', logout);
router.post('/verify-email', verifyEmail);

module.exports = router;
