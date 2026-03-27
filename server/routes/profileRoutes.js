const express = require('express');
const router = express.Router();
const {
  getProfile,
  getCachedProfile,
  compareProfiles
} = require('../controllers/profileController');

router.get('/compare', compareProfiles);
router.get('/:username', getProfile);
router.get('/:username/cached', getCachedProfile);

module.exports = router;
