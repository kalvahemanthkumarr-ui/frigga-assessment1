const mongoose = require('mongoose');

const placementDriveSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true, maxlength: 150 },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  driveDate: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true },
  description: { type: String, trim: true, maxlength: 3000 },
  eligibility: {
    minimumCgpa: { type: Number, min: 0, max: 10, default: 0 },
    maximumBacklogs: { type: Number, min: 0, default: 10 },
    departments: [{ type: String, trim: true }],
    graduationYears: [{ type: Number }],
  },
  status: { type: String, enum: ['scheduled', 'ongoing', 'completed', 'cancelled'], default: 'scheduled' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('PlacementDrive', placementDriveSchema);
