const express = require('express');
const router = express.Router();
const { getStores, submitRating } = require('../controllers/storeController');
const { authenticate, authorizeRoles } = require('../middleware/auth');

router.use(authenticate, authorizeRoles('user'));

router.get('/', getStores);
router.post('/rate', submitRating);

module.exports = router;
