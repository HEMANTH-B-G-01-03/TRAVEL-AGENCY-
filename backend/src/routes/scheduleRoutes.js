const express = require('express');
const controller = require('../controllers/scheduleController');
const validator = require('../validators/scheduleValidator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(protect);
router.param('id', validate.validateId);
router.get('/search', controller.search);
router.get('/:id/seats', controller.seats);

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', authorize(ROLES.ADMIN, ROLES.STAFF), validate.body(validator.create), controller.create);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.STAFF), validate.body(validator.update), controller.update);
router.delete('/:id', authorize(ROLES.ADMIN), controller.remove);

module.exports = router;
