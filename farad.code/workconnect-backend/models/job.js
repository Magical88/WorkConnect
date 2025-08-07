const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  location: String,
  salary: String,
  description: {
    type: String,
    required: true
  },
  requirements: [String],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employer'
  }
}, { timestamps: true });

module.exports = mongoose.model('Job', JobSchema);
