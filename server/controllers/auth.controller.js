const bcrypt = require('bcryptjs')
const { matchedData } = require('express-validator')
const User = require('../models/User')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const { issueSession, clearSession } = require('../utils/generateToken')

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = matchedData(req)
  const exists = await User.exists({ email })
  if (exists) throw new ApiError(409, 'An account with this email already exists')
  const passwordHash = await bcrypt.hash(password, 12)
  const user = await User.create({ name, email, passwordHash })
  const csrfToken = issueSession(res, user.id)
  res.status(201).json({ success: true, data: { user: user.toSafeObject(), csrfToken } })
})

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = matchedData(req)
  const user = await User.findOne({ email }).select('+passwordHash')
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new ApiError(401, 'Email or password is incorrect')
  const csrfToken = issueSession(res, user.id)
  res.json({ success: true, data: { user: user.toSafeObject(), csrfToken } })
})

exports.logout = asyncHandler(async (req, res) => { clearSession(res); res.json({ success: true, message: 'You have been logged out' }) })
exports.me = asyncHandler(async (req, res) => res.json({ success: true, data: { user: req.user.toSafeObject(), csrfToken: req.cookies.jobtrack_csrf } }))
