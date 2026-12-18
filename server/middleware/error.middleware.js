const ApiError = require('../utils/ApiError')
exports.notFound = (req, res, next) => next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
exports.errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500
  let message = err.message || 'An unexpected error occurred'
  if (err.name === 'ValidationError') { status = 400; message = 'Validation failed' }
  if (err.name === 'CastError') { status = 400; message = 'Invalid record identifier' }
  if (err.code === 11000) { status = 409; message = 'A record with that value already exists' }
  if (process.env.NODE_ENV !== 'test' && status >= 500) console.error(err)
  res.status(status).json({ success: false, message, ...(err.details ? { errors: err.details } : {}) })
}
