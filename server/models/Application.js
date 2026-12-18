const mongoose = require('mongoose')

const statuses = ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Interview Completed', 'Offer Received', 'Rejected', 'Withdrawn']
const ApplicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 120 },
  jobTitle: { type: String, required: true, trim: true, maxlength: 160 },
  location: { type: String, trim: true, maxlength: 120, default: '' },
  employmentType: { type: String, enum: ['Full-time', 'Internship', 'Part-time', 'Contract', 'Freelance'], required: true },
  workArrangement: { type: String, enum: ['Remote', 'Hybrid', 'On-site'], required: true },
  source: { type: String, trim: true, maxlength: 100, default: '' },
  applicationDate: { type: Date, required: true, index: true },
  jobUrl: { type: String, trim: true, maxlength: 2048, default: '' },
  companyWebsite: { type: String, trim: true, maxlength: 2048, default: '' },
  recruiterName: { type: String, trim: true, maxlength: 100, default: '' },
  recruiterEmail: { type: String, trim: true, lowercase: true, maxlength: 254, default: '' },
  recruiterPhone: { type: String, trim: true, maxlength: 32, default: '' },
  salaryRange: { type: String, trim: true, maxlength: 100, default: '' },
  currency: { type: String, trim: true, uppercase: true, maxlength: 8, default: 'INR' },
  status: { type: String, enum: statuses, default: 'Applied', index: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium', index: true },
  notes: { type: String, trim: true, maxlength: 10000, default: '' },
  followUpDate: { type: Date, default: null }
}, { timestamps: true, versionKey: false })

ApplicationSchema.index({ userId: 1, applicationDate: -1 })
ApplicationSchema.index({ userId: 1, status: 1 })
ApplicationSchema.index({ userId: 1, company: 1, jobTitle: 1 })
module.exports = mongoose.model('Application', ApplicationSchema)
module.exports.statuses = statuses
