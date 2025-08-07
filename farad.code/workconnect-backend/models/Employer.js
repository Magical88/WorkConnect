const mongoose = require('mongoose');

const EmployerSchema = new mongoose.Schema({
  companyName: {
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
  location: String,
  industry: String,
}, { timestamps: true });

module.exports = mongoose.model('Employer', EmployerSchema);
