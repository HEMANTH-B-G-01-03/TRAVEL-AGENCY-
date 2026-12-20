const express = require('express');
const controller = require('../controllers/authController');
const validator = require('../validators/authValidator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimit');

const router = express.Router();

router.post('/register', authLimiter, validate.body(validator.register), controller.register);
router.post('/login', authLimiter, validate.body(validator.login), controller.login);
router.get('/me', protect, controller.me);

module.exports = router;
