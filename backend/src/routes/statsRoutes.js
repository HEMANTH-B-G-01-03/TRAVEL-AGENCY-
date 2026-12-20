const express = require('express');
const controller = require('../controllers/statsController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.get('/dashboard', protect, authorize(ROLES.ADMIN, ROLES.STAFF), controller.dashboard);

module.exports = router;
