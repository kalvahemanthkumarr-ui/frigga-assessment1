const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true },
  requiredSkills: [{ type: String, trim: true }],
  location: { type: String, trim: true },
  employmentType: { type: String, enum: ['full-time', 'internship', 'part-time', 'contract'], default: 'full-time' },
  salary: { type: String, trim: true },
  eligibility: {
    minimumCgpa: { type: Number, min: 0, max: 10, default: 0 },
    maximumBacklogs: { type: Number, min: 0, default: 10 },
    departments: [{ type: String, trim: true }],
    graduationYears: [{ type: Number }],
  },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'closed'], default: 'pending' },
  deadline: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
