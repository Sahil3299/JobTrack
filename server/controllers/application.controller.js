const { matchedData } = require('express-validator')
const Application = require('../models/Application')
const Interview = require('../models/Interview')
const Activity = require('../models/Activity')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const { logActivity } = require('../utils/activity')
const { makeCsv } = require('../utils/csv')

function buildFilter(userId, params) {
  const filter = { userId }
  const search = String(params.search || '').trim()
  if (search) {
    const literalSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    filter.$or = ['company', 'jobTitle', 'location'].map((field) => ({ [field]: { $regex: literalSearch, $options: 'i' } }))
  }
  for (const field of ['status', 'priority', 'employmentType', 'workArrangement']) if (params[field]) filter[field] = params[field]
  if (params.from || params.to) filter.applicationDate = { ...(params.from ? { $gte: new Date(params.from) } : {}), ...(params.to ? { $lte: new Date(`${params.to}T23:59:59.999Z`) } : {}) }
  return filter
}
function sortFor(value) { return { newest: { applicationDate: -1, createdAt: -1 }, oldest: { applicationDate: 1 }, company: { company: 1, jobTitle: 1 }, status: { status: 1, applicationDate: -1 } }[value] || { applicationDate: -1, createdAt: -1 } }

exports.list = asyncHandler(async (req, res) => {
  const params = matchedData(req, { locations: ['query'] })
  const page = params.page || 1; const limit = params.limit || 20
  const filter = buildFilter(req.user._id, params)
  const [applications, total] = await Promise.all([Application.find(filter).sort(sortFor(params.sort)).skip((page - 1) * limit).limit(limit), Application.countDocuments(filter)])
  res.json({ success: true, data: { applications, pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 } } })
})
exports.getOne = asyncHandler(async (req, res) => {
  const application = await Application.findOne({ _id: req.params.id, userId: req.user._id })
  if (!application) throw new ApiError(404, 'Application not found')
  const interviews = await Interview.find({ applicationId: application._id, userId: req.user._id }).sort({ interviewDate: 1, startTime: 1 })
  res.json({ success: true, data: { application, interviews } })
})
exports.create = asyncHandler(async (req, res) => {
  const data = matchedData(req, { locations: ['body'] })
  const application = await Application.create({ ...data, userId: req.user._id })
  await logActivity({ userId: req.user._id, applicationId: application._id, eventType: 'application_created', newValue: { status: application.status }, message: `Added ${application.company} — ${application.jobTitle}` })
  res.status(201).json({ success: true, data: { application } })
})
exports.update = asyncHandler(async (req, res) => {
  const data = matchedData(req, { locations: ['body'] })
  const application = await Application.findOne({ _id: req.params.id, userId: req.user._id })
  if (!application) throw new ApiError(404, 'Application not found')
  const previousStatus = application.status
  Object.assign(application, data); await application.save()
  if (data.status && data.status !== previousStatus) await logActivity({ userId: req.user._id, applicationId: application._id, eventType: 'status_changed', previousValue: previousStatus, newValue: application.status, message: `Status changed to ${application.status}` })
  else await logActivity({ userId: req.user._id, applicationId: application._id, eventType: 'application_updated', message: `Updated ${application.company} — ${application.jobTitle}` })
  res.json({ success: true, data: { application } })
})
exports.remove = asyncHandler(async (req, res) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
  if (!application) throw new ApiError(404, 'Application not found')
  await Promise.all([Interview.deleteMany({ applicationId: application._id, userId: req.user._id }), Activity.deleteMany({ applicationId: application._id, userId: req.user._id })])
  await logActivity({ userId: req.user._id, eventType: 'application_deleted', message: `Deleted ${application.company} — ${application.jobTitle}` })
  res.json({ success: true, message: 'Application and its related records were deleted' })
})
exports.exportCsv = asyncHandler(async (req, res) => {
  const params = matchedData(req, { locations: ['query'] })
  const filter = buildFilter(req.user._id, params)
  const applications = await Application.find(filter).sort(sortFor(params.sort)).lean()
  const headers = [
    ['Company', (a) => a.company], ['Job title', (a) => a.jobTitle], ['Location', (a) => a.location], ['Employment type', (a) => a.employmentType], ['Work arrangement', (a) => a.workArrangement], ['Source', (a) => a.source], ['Application date', (a) => a.applicationDate?.toISOString().slice(0, 10)], ['Status', (a) => a.status], ['Priority', (a) => a.priority], ['Follow-up date', (a) => a.followUpDate?.toISOString().slice(0, 10)], ['Notes', (a) => a.notes]
  ].map(([label, value]) => ({ label, value }))
  res.setHeader('Content-Type', 'text/csv; charset=utf-8'); res.setHeader('Content-Disposition', `attachment; filename="jobtrack-applications-${new Date().toISOString().slice(0, 10)}.csv"`)
  res.send(`\uFEFF${makeCsv(applications, headers)}`)
})
