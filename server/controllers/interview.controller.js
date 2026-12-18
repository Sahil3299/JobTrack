const { matchedData } = require('express-validator')
const Interview = require('../models/Interview')
const Application = require('../models/Application')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const { logActivity } = require('../utils/activity')

function filterFor(req) {
  const filter = { userId: req.user._id }
  if (req.query.status) filter.status = req.query.status
  if (req.query.applicationId) filter.applicationId = req.query.applicationId
  if (req.query.from || req.query.to) filter.interviewDate = { ...(req.query.from ? { $gte: new Date(req.query.from) } : {}), ...(req.query.to ? { $lte: new Date(`${req.query.to}T23:59:59.999Z`) } : {}) }
  return filter
}
exports.list = asyncHandler(async (req, res) => {
  const interviews = await Interview.find(filterFor(req)).populate('applicationId', 'company jobTitle status').sort({ interviewDate: 1, startTime: 1 })
  res.json({ success: true, data: { interviews } })
})
exports.getOne = asyncHandler(async (req, res) => {
  const interview = await Interview.findOne({ _id: req.params.id, userId: req.user._id }).populate('applicationId', 'company jobTitle status')
  if (!interview) throw new ApiError(404, 'Interview not found')
  res.json({ success: true, data: { interview } })
})
exports.create = asyncHandler(async (req, res) => {
  const data = matchedData(req, { locations: ['body'] })
  const application = await Application.findOne({ _id: data.applicationId, userId: req.user._id })
  if (!application) throw new ApiError(404, 'The selected application was not found')
  const interview = await Interview.create({ ...data, userId: req.user._id })
  await logActivity({ userId: req.user._id, applicationId: application._id, interviewId: interview._id, eventType: 'interview_scheduled', newValue: { date: interview.interviewDate, round: interview.interviewRound }, message: `${interview.interviewRound} interview scheduled` })
  res.status(201).json({ success: true, data: { interview } })
})
exports.update = asyncHandler(async (req, res) => {
  const data = matchedData(req, { locations: ['body'] })
  const interview = await Interview.findOne({ _id: req.params.id, userId: req.user._id })
  if (!interview) throw new ApiError(404, 'Interview not found')
  if (data.applicationId && data.applicationId !== interview.applicationId.toString()) {
    const application = await Application.findOne({ _id: data.applicationId, userId: req.user._id }); if (!application) throw new ApiError(404, 'The selected application was not found')
  }
  const wasCancelled = data.status === 'Cancelled' && interview.status !== 'Cancelled'
  Object.assign(interview, data); await interview.save()
  await logActivity({ userId: req.user._id, applicationId: interview.applicationId, interviewId: interview._id, eventType: wasCancelled ? 'interview_cancelled' : 'interview_updated', message: wasCancelled ? 'Interview cancelled' : `${interview.interviewRound} interview updated` })
  res.json({ success: true, data: { interview } })
})
exports.remove = asyncHandler(async (req, res) => {
  const interview = await Interview.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
  if (!interview) throw new ApiError(404, 'Interview not found')
  await logActivity({ userId: req.user._id, applicationId: interview.applicationId, eventType: 'interview_deleted', message: `${interview.interviewRound} interview deleted` })
  res.json({ success: true, message: 'Interview deleted' })
})
