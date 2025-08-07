const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const verifyToken = require('../middleware/verifyToken');
const { verifyEmployer } = require('../middleware/roleCheck');
const Job = require('../models/job');

// ✅ POST a new job (employer only)
router.post('/', auth, verifyEmployer, async (req, res) => {
  try {
    const { title, company, description, location, salary, requirements } = req.body;
    const newJob = new Job({
      title,
      company,
      description,
      location,
      salary,
      requirements,
      createdBy: req.user.id,
    });
    const savedJob = await newJob.save();
    res.status(201).json({ msg: 'Job created successfully!', job: savedJob });
  } catch (err) {
    console.error('Job POST Error:', err.message);
    res.status(500).json({ msg: 'Server error while posting job.', error: err.message });
  }
});

// ✅ GET all jobs (Public)
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json({ msg: 'Server error while fetching jobs' });
  }
});

// ✅ GET jobs posted by logged-in employer
router.get('/my-jobs', auth, verifyEmployer, async (req, res) => {
  try {
    const jobs = await Job.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    console.error('Error fetching employer jobs:', err.message);
    res.status(500).json({ msg: 'Server error while fetching your jobs' });
  }
});

// ✅ GET jobs with filters
router.get('/search', async (req, res) => {
  try {
    const { title, location, minSalary } = req.query;
    const filter = {};
    if (title) filter.title = { $regex: title, $options: 'i' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (minSalary) filter.salary = { $gte: parseInt(minSalary) };
    const jobs = await Job.find(filter);
    res.status(200).json(jobs);
  } catch (err) {
    console.error('Filtered job search error:', err.message);
    res.status(500).json({ msg: 'Server error during filtered job search.' });
  }
});

// ✅ Save job to user's saved list
router.post('/save', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.savedJobs.push(req.body.jobId);
    await user.save();
    res.json({ msg: 'Job saved!' });
  } catch (err) {
    res.status(500).json({ msg: 'Failed to save job' });
  }
});

// ✅ EDIT job post
router.put('/:id', auth, verifyEmployer, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    if (job.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized to update this job' });
    }
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    res.status(200).json({ msg: 'Job updated successfully', job: updatedJob });
  } catch (err) {
    res.status(500).json({ msg: 'Server error while updating job' });
  }
});

// ✅ DELETE job
router.delete('/:id', auth, verifyEmployer, async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    res.status(200).json({ msg: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error while deleting job' });
  }
});
// ✅ GET job by ID — this MUST be last!
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found.' });
    res.status(200).json(job);
  } catch (err) {
    console.error('Get job by ID error:', err.message);
    res.status(500).json({ msg: 'Server error while retrieving job.' });
  }
});


router.get('/jobs/:id', async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ msg: "Job not found" });
  res.json(job);
});



module.exports = router;
