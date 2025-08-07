const express = require('express');
const router = express.Router();
const Job = require('../models/job');
const Application = require('../models/Application');
const User = require('../models/User');
const verifyAdmin = require('../middleware/verifyAdmin');
const User = require('../models/User');


// Admin statistics route
router.get('/admin/stats', verifyAdmin, async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });

    res.json({ totalJobs, totalApplications, totalUsers, totalEmployers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});


// GET all users (for admin panel)
router.get('/users', verifyAdmin, async (req, res) => {
  try {
    const users = await User.find({ role: { $in: ['user', 'employer'] } }).select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: 'Server error fetching users' });
  }
});

// PUT suspend user
router.put('/suspend/:id', verifyAdmin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { suspended: true });
    res.json({ msg: 'User suspended successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Error suspending user' });
  }
});

// PUT unsuspend user
router.put('/unsuspend/:id', verifyAdmin, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { suspended: false });
    res.json({ msg: 'User unsuspended successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Error unsuspending user' });
  }
});




// GET /api/admin/analytics
router.get('/analytics', verifyAdmin, async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });

    const jobsPerDay = await Job.aggregate([
      {
        $group: {
          _id: { $substr: ["$createdAt", 0, 10] },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } },
      { $limit: 7 }
    ]);

    const applicationsPerJob = await Application.aggregate([
      {
        $group: {
          _id: "$jobId",
          totalApplications: { $sum: 1 }
        }
      },
      { $sort: { totalApplications: -1 } },
      { $limit: 5 }
    ]);

    // Populate job details including company name
    const populatedApplications = await Promise.all(
      applicationsPerJob.map(async (app) => {
        const job = await Job.findById(app._id);
        return {
          jobId: app._id,
          totalApplications: app.totalApplications,
          title: job?.title || "Unknown Job",
          company: job?.company || "Unknown Company"
        };
      })
    );

    res.json({
      totalJobs,
      totalApplications,
      totalUsers,
      totalEmployers,
      jobsPerDay,
      applicationsPerJob: populatedApplications
    });
  } catch (error) {
    res.status(500).json({ msg: "Failed to load analytics" });
  }
});

module.exports = router;
