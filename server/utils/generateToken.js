const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const crossSite = () => process.env.CROSS_SITE_COOKIES === 'true'
const baseCookieOptions = () => ({ secure: process.env.NODE_ENV === 'production' || crossSite(), sameSite: crossSite() ? 'none' : 'lax', maxAge: 7 * 24 * 60 * 60 * 1000, path: '/' })
const cookieOptions = () => ({ ...baseCookieOptions(), httpOnly: true })
const csrfOptions = () => ({ ...baseCookieOptions(), httpOnly: false })
function issueSession(res, userId) {
  const token = jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })
  res.cookie('jobtrack_token', token, cookieOptions())
  const csrfToken = crypto.randomBytes(32).toString('hex')
  res.cookie('jobtrack_csrf', csrfToken, csrfOptions())
  return csrfToken
}
function clearSession(res) {
  const { maxAge, ...options } = baseCookieOptions()
  res.clearCookie('jobtrack_token', { ...options, httpOnly: true }); res.clearCookie('jobtrack_csrf', { ...options, httpOnly: false })
}
module.exports = { issueSession, clearSession }
