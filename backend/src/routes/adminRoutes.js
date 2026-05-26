const express = require('express');
const router = express.Router();
const { getDashboard, addUser, addStore, getUsers, getUserById, getStores } = require('../controllers/adminController');
const { authenticate, authorizeRoles } = require('../middleware/auth');
const { registerValidation, storeValidation } = require('../middleware/validate');

router.use(authenticate, authorizeRoles('admin'));

router.get('/dashboard', getDashboard);
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.post('/users', registerValidation, addUser);
router.get('/stores', getStores);
router.post('/stores', storeValidation, addStore);

module.exports = router;
