const express = require('express');
const controller = require('../controllers/maintenanceController');
const validator = require('../validators/maintenanceValidator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { ROLES } = require('../config/constants');

const router = express.Router();

router.use(protect);
router.param('id', validate.validateId);

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', authorize(ROLES.ADMIN, ROLES.STAFF), validate.body(validator.create), controller.create);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.STAFF), validate.body(validator.update), controller.update);
router.delete('/:id', authorize(ROLES.ADMIN), controller.remove);

module.exports = router;
