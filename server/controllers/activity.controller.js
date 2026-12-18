const Activity = require('../models/Activity')
const Application = require('../models/Application')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1); const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100)
  const filter = { userId: req.user._id }; if (req.query.applicationId) filter.applicationId = req.query.applicationId
  const [activities, total] = await Promise.all([Activity.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit), Activity.countDocuments(filter)])
  res.json({ success: true, data: { activities, pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 } } })
})
exports.forApplication = asyncHandler(async (req, res) => {
  const application = await Application.exists({ _id: req.params.id, userId: req.user._id }); if (!application) throw new ApiError(404, 'Application not found')
  const activities = await Activity.find({ userId: req.user._id, applicationId: req.params.id }).sort({ createdAt: -1 })
  res.json({ success: true, data: { activities } })
})
