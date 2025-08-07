const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');

// ✅ Import the authentication and role-check middlewares
const authMiddleware = require('../middleware/authMiddleware');
const { verifyEmployer } = require('../middleware/roleCheck');

// ✅ Protected Employer Dashboard Route
router.get('/dashboard', authMiddleware, verifyEmployer, (req, res) => {
  res.status(200).json({
    msg: "Welcome to the Employer Dashboard",
    userId: req.user.id,
    role: req.user.role
  });
});
router.get('/dashboard', verifyToken, async (req, res) => {
  if (req.user.role !== 'employer') return res.status(403).json({ msg: 'Forbidden' });

  const jobs = await Job.find({ employer: req.user.id });
  res.json(jobs);
});


module.exports = router;
