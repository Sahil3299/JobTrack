const Application = require('../models/Application')
const Interview = require('../models/Interview')
const Activity = require('../models/Activity')
const asyncHandler = require('../utils/asyncHandler')

const groupCount = (userId, field) => Application.aggregate([{ $match: { userId } }, { $group: { _id: `$${field}`, value: { $sum: 1 } } }, { $project: { _id: 0, name: '$_id', value: 1 } }, { $sort: { name: 1 } }])
exports.overview = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const since = new Date(); since.setMonth(since.getMonth() - 11); since.setDate(1); since.setHours(0, 0, 0, 0)
  const [byStatus, byEmploymentType, byWorkArrangement, monthly] = await Promise.all([
    groupCount(userId, 'status'), groupCount(userId, 'employmentType'), groupCount(userId, 'workArrangement'),
    Application.aggregate([{ $match: { userId, applicationDate: { $gte: since } } }, { $group: { _id: { year: { $year: '$applicationDate' }, month: { $month: '$applicationDate' } }, value: { $sum: 1 } } }, { $sort: { '_id.year': 1, '_id.month': 1 } }, { $project: { _id: 0, name: { $dateToString: { format: '%b %Y', date: { $dateFromParts: { year: '$_id.year', month: '$_id.month' } } } }, value: 1 } }])
  ])
  res.json({ success: true, data: { byStatus, byEmploymentType, byWorkArrangement, monthly, definitions: { interviewToOffer: 'Offer Received applications divided by applications with at least one completed interview.' } } })
})
exports.conversion = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const completedApplications = await Interview.distinct('applicationId', { userId, status: 'Completed' })
  const offers = await Application.countDocuments({ userId, status: 'Offer Received' })
  const count = completedApplications.length
  res.json({ success: true, data: { completedInterviewApplications: count, offers, interviewToOfferRate: count ? Number(((offers / count) * 100).toFixed(1)) : null, sufficientData: count > 0 } })
})
exports.applications = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const since = new Date(); since.setMonth(since.getMonth() - 11); since.setDate(1); since.setHours(0, 0, 0, 0)
  const [timing, trends] = await Promise.all([
    Activity.aggregate([{ $match: { userId, eventType: 'status_changed' } }, { $lookup: { from: 'applications', localField: 'applicationId', foreignField: '_id', as: 'application' } }, { $unwind: '$application' }, { $project: { days: { $dateDiff: { startDate: '$application.applicationDate', endDate: '$createdAt', unit: 'day' } } } }, { $match: { days: { $gte: 0 } } }, { $group: { _id: null, averageDays: { $avg: '$days' }, samples: { $sum: 1 } } }]),
    Activity.aggregate([{ $match: { userId, eventType: 'status_changed', createdAt: { $gte: since } } }, { $group: { _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } }, offers: { $sum: { $cond: [{ $eq: ['$newValue', 'Offer Received'] }, 1, 0] } }, rejections: { $sum: { $cond: [{ $eq: ['$newValue', 'Rejected'] }, 1, 0] } } } }, { $sort: { '_id.year': 1, '_id.month': 1 } }, { $project: { _id: 0, name: { $dateToString: { format: '%b %Y', date: { $dateFromParts: { year: '$_id.year', month: '$_id.month' } } } }, offers: 1, rejections: 1 } }])
  ])
  const result = timing[0]
  res.json({ success: true, data: { averageDaysToStatusChange: result ? Number(result.averageDays.toFixed(1)) : null, samples: result?.samples || 0, sufficientData: Boolean(result), trends } })
})
