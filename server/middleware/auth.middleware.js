const jwt = require('jsonwebtoken')
const User = require('../models/User')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')

exports.requireAuth = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization
  const token = req.cookies.jobtrack_token || (header && header.startsWith('Bearer ') ? header.slice(7) : null)
  if (!token) throw new ApiError(401, 'Authentication is required')
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.sub)
    if (!user) throw new Error('User no longer exists')
    req.user = user
    next()
  } catch (_) { throw new ApiError(401, 'Your session is invalid or has expired') }
})

exports.requireCsrf = (req, res, next) => {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) || !req.cookies.jobtrack_token) return next()
  if (!req.headers['x-csrf-token'] || req.headers['x-csrf-token'] !== req.cookies.jobtrack_csrf) return next(new ApiError(403, 'Invalid security token. Refresh and try again.'))
  next()
}
