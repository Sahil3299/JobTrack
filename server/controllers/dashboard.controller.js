const Application = require('../models/Application')
const Interview = require('../models/Interview')
const Activity = require('../models/Activity')
const asyncHandler = require('../utils/asyncHandler')

const statusKeys = ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Interview Completed', 'Offer Received', 'Rejected', 'Withdrawn']
exports.stats = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const grouped = await Application.aggregate([{ $match: { userId } }, { $group: { _id: '$status', count: { $sum: 1 } } }])
  const byStatus = Object.fromEntries(statusKeys.map((status) => [status, 0])); grouped.forEach(({ _id, count }) => { byStatus[_id] = count })
  const total = grouped.reduce((sum, item) => sum + item.count, 0)
  res.json({ success: true, data: { total, byStatus } })
})
exports.recent = asyncHandler(async (req, res) => {
  const applications = await Application.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(6)
  const activity = await Activity.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(8)
  res.json({ success: true, data: { applications, activity } })
})
exports.upcoming = asyncHandler(async (req, res) => {
  const start = new Date(); start.setHours(0, 0, 0, 0)
  const end = new Date(start); end.setDate(end.getDate() + 7)
  const [interviews, followUps] = await Promise.all([
    Interview.find({ userId: req.user._id, status: { $in: ['Scheduled', 'Rescheduled'] }, interviewDate: { $gte: start } }).populate('applicationId', 'company jobTitle').sort({ interviewDate: 1, startTime: 1 }).limit(10),
    Application.find({ userId: req.user._id, followUpDate: { $gte: start, $lte: end }, status: { $nin: ['Rejected', 'Withdrawn'] } }).sort({ followUpDate: 1 }).limit(10)
  ])
  res.json({ success: true, data: { interviews, followUps } })
})
