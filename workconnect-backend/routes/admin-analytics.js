const express = require('express');
const router = express.Router();
const Job = require('../models/job');
const Application = require('../models/Application');
const User = require('../models/User');
const verifyAdmin = require('../middleware/verifyAdmin');

// GET /api/admin/analytics
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });

    // Jobs per day (last 7 days)
    const jobsPerDay = await Job.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Applications per job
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

    res.json({
      totalJobs,
      totalApplications,
      totalUsers,
      totalEmployers,
      jobsPerDay,
      applicationsPerJob
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error generating analytics" });
  }
});

module.exports = router;
