const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, trim: true },
  recipientRole: { type: String, enum: ['all', 'student', 'recruiter', 'officer', 'admin'], required: true },
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  title: { type: String, required: true, trim: true, maxlength: 150 },
  message: { type: String, required: true, trim: true, maxlength: 3000 },
  read: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
