const express = require('express');
const router = express.Router();
const { register, login, updatePassword } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { registerValidation, loginValidation, passwordValidation } = require('../middleware/validate');

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.put('/update-password', authenticate, passwordValidation, updatePassword);

module.exports = router;
