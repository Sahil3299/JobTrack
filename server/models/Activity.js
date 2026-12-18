const mongoose = require('mongoose')

const ActivitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', index: true },
  interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview' },
  eventType: { type: String, required: true, enum: ['application_created', 'application_updated', 'status_changed', 'application_deleted', 'interview_scheduled', 'interview_updated', 'interview_cancelled', 'interview_deleted'] },
  previousValue: mongoose.Schema.Types.Mixed,
  newValue: mongoose.Schema.Types.Mixed,
  message: { type: String, trim: true, maxlength: 300 }
}, { timestamps: { createdAt: true, updatedAt: false }, versionKey: false })
ActivitySchema.index({ userId: 1, createdAt: -1 })
ActivitySchema.index({ applicationId: 1, createdAt: -1 })
module.exports = mongoose.model('Activity', ActivitySchema)
