const mongoose = require('mongoose')

const InterviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true, index: true },
  interviewRound: { type: String, enum: ['HR', 'Technical', 'Coding', 'Managerial', 'Assignment', 'Final', 'Other'], required: true },
  interviewType: { type: String, trim: true, maxlength: 80, default: '' },
  interviewDate: { type: Date, required: true, index: true },
  startTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  endTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  interviewMode: { type: String, enum: ['Online', 'In-person', 'Phone'], required: true },
  meetingLink: { type: String, trim: true, maxlength: 2048, default: '' },
  venue: { type: String, trim: true, maxlength: 300, default: '' },
  interviewerName: { type: String, trim: true, maxlength: 100, default: '' },
  interviewerEmail: { type: String, trim: true, lowercase: true, maxlength: 254, default: '' },
  notes: { type: String, trim: true, maxlength: 5000, default: '' },
  status: { type: String, enum: ['Scheduled', 'Completed', 'Rescheduled', 'Cancelled'], default: 'Scheduled', index: true }
}, { timestamps: true, versionKey: false })

InterviewSchema.index({ userId: 1, interviewDate: 1, startTime: 1 })
InterviewSchema.pre('validate', function validateTimes(next) {
  if (this.startTime && this.endTime && this.startTime >= this.endTime) return next(new Error('End time must be after start time'))
  next()
})
module.exports = mongoose.model('Interview', InterviewSchema)
