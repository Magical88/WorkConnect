const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Applicant name (from form)
  email: { type: String, required: true },
  coverLetter: { type: String, required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true }, // For UI purposes

  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true }, // For tracking
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  status: { 
    type: String, 
    enum: ['pending', 'reviewed', 'accepted', 'rejected'], 
    default: 'pending' 
  },
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
