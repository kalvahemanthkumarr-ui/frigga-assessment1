const express = require('express');
const { register, login, me } = require('../controllers/authController');
const { registerValidation, loginValidation } = require('../validators/authValidators');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.get('/me', protect, me);

module.exports = router;
