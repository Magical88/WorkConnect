const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const Job = require("../models/job");
const verifyToken = require("../middleware/verifyToken");

// PUBLIC: Submit application via apply.html (no login required)
router.post("/", async (req, res) => {
  const { name, email, coverLetter, jobId } = req.body;

  if (!name || !email || !coverLetter || !jobId) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  try {
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ msg: "Job not found" });

    const application = new Application({
      name,
      email,
      coverLetter,
      job: jobId,     // for display
      jobId,          // for tracking
      status: "pending"
    });

    await application.save();
    res.status(201).json({ msg: "Application submitted successfully!" });
  } catch (err) {
    console.error("Submit error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// PRIVATE: Authenticated users apply via 'Apply Now' (dashboard or jobs.html)
router.post("/apply", verifyToken, async (req, res) => {
  try {
    const { jobId } = req.body;
    const userId = req.user.id;

    const exists = await Application.findOne({ jobId, userId });
    if (exists) return res.status(400).json({ msg: "You already applied for this job." });

    const app = new Application({
      jobId,
      job: jobId,
      userId,
      name: req.user.name || "Unnamed",
      email: req.user.email || "NoEmail",
      coverLetter: "Submitted via dashboard", // optional placeholder
      status: "pending"
    });

    await app.save();
    res.status(201).json({ msg: "Application submitted successfully!" });
  } catch (err) {
    console.error("Apply error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
});

// PRIVATE: Fetch all applications submitted by logged-in user
router.get("/my-applications", verifyToken, async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user.id }).populate("jobId");
    res.json(apps);
  } catch (err) {
    console.error("Fetch error:", err.message);
    res.status(500).json({ msg: "Failed to fetch applications" });
  }
});

module.exports = router;
