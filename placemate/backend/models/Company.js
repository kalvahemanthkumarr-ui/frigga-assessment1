const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  website: { type: String, trim: true },
  industry: { type: String, trim: true },
  location: { type: String, trim: true },
  description: { type: String, trim: true, maxlength: 3000 },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  rejectionReason: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
