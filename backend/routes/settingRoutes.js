const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getSettings, updateSettings, resetSettings } = require('../controllers/settingController');

router.use(protect);
router.use(authorize('admin'));

router.get('/', getSettings);
router.put('/', updateSettings);
router.post('/reset', resetSettings);

module.exports = router;