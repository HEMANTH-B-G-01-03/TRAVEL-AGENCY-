const express = require('express');

const router = express.Router();

router.get('/health', (req, res) => res.json({ success: true, status: 'ok', time: new Date().toISOString() }));

router.use('/auth', require('./authRoutes'));
router.use('/stats', require('./statsRoutes'));
router.use('/buses', require('./busRoutes'));
router.use('/routes', require('./routeRoutes'));
router.use('/stops', require('./stopRoutes'));
router.use('/drivers', require('./driverRoutes'));
router.use('/schedules', require('./scheduleRoutes'));
router.use('/bookings', require('./bookingRoutes'));
router.use('/passengers', require('./passengerRoutes'));
router.use('/payments', require('./paymentRoutes'));
router.use('/maintenance', require('./maintenanceRoutes'));
router.use('/feedback', require('./feedbackRoutes'));

module.exports = router;
