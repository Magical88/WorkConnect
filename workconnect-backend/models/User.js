const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['employer', 'jobseeker'],
    default: 'jobseeker'
  },
  suspended: {
  type: Boolean,
  default: false
}
  savedJobs: [{
    type: mongoose.Schema.Types.ObjectId, ref: 'Job'}]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema)