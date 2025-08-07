const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const User = require('../models/User');
const Job = require('../models/job'); // ✅ Make sure this exists

// ✅ GET full user profile (optional use)
router.get('/dashboard', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ✅ GET saved jobs (with full job details)
router.get('/saved', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('savedJobs');
    res.status(200).json(user.savedJobs || []);
  } catch (err) {
    console.error('Error loading saved jobs:', err.message);
    res.status(500).json({ msg: 'Failed to load saved jobs' });
  }
});

module.exports = router;
