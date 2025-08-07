const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Storage settings
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/cvs');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// POST route to upload CV
router.post('/upload-cv', upload.single('cvFile'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  // Optionally save the filename to the user's profile in MongoDB
  // UserModel.findByIdAndUpdate(req.user.id, { cv: req.file.filename })

  res.status(200).json({ message: 'CV uploaded successfully!', file: req.file.filename });
});

module.exports = router;
