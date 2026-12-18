const { body } = require('express-validator')
exports.profileRules = [body('name').optional().trim().isLength({ min: 2, max: 80 }), body('profileImage').optional({ values: 'falsy' }).isURL({ protocols: ['http', 'https'], require_protocol: true })]
exports.passwordRules = [body('currentPassword').isString().notEmpty().withMessage('Current password is required'), body('newPassword').isString().isLength({ min: 8, max: 128 }).withMessage('New password must be 8–128 characters')]
exports.preferenceRules = [body('theme').optional().isIn(['light', 'dark', 'system']), body('dateFormat').optional().isString().trim().isLength({ max: 40 }), body('timezone').optional().isString().trim().isLength({ min: 1, max: 80 })]
