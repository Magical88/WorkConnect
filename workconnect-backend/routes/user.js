// Save or Unsave Job
router.post('/save-job/:jobId', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const jobId = req.params.jobId;

    if (!user.savedJobs.includes(jobId)) {
      user.savedJobs.push(jobId);
    } else {
      user.savedJobs = user.savedJobs.filter(id => id.toString() !== jobId);
    }

    await user.save();
    res.status(200).json({ success: true, savedJobs: user.savedJobs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to save job' });
  }
});


