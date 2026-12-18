const { rateLimit } = require('express-rate-limit')
const makeMessage = (message) => ({ success: false, message })
const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 600, standardHeaders: 'draft-7', legacyHeaders: false, message: makeMessage('Too many requests. Please try again shortly.') })
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 15, standardHeaders: 'draft-7', legacyHeaders: false, message: makeMessage('Too many authentication attempts. Please try again later.') })
module.exports = { generalLimiter, authLimiter }
