const { body } = require('express-validator')
const passwordRules = body('password').isString().isLength({ min: 8, max: 128 }).withMessage('Password must be 8–128 characters')
exports.registerRules = [
  body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name must be 2–80 characters'),
  body('email').trim().normalizeEmail().isEmail().withMessage('Provide a valid email address'), passwordRules
]
exports.loginRules = [body('email').trim().normalizeEmail().isEmail().withMessage('Provide a valid email address'), body('password').isString().notEmpty().withMessage('Password is required')]
