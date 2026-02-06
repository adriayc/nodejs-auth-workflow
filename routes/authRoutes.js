const express = require('express');
//Controllers
const { register, login, logout } = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.delete('/logout', logout);

module.exports = router;
