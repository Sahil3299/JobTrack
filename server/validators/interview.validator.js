const { body, param, query } = require('express-validator')
const rounds = ['HR', 'Technical', 'Coding', 'Managerial', 'Assignment', 'Final', 'Other']; const modes = ['Online', 'In-person', 'Phone']; const statuses = ['Scheduled', 'Completed', 'Rescheduled', 'Cancelled']
function interviewRules(update = false) {
  const maybe = (chain) => update ? chain.optional() : chain; const time = (field) => maybe(body(field).matches(/^([01]\d|2[0-3]):[0-5]\d$/).withMessage(`${field} must use HH:MM`))
  return [maybe(body('applicationId').isMongoId().withMessage('Choose a valid application')), maybe(body('interviewRound').isIn(rounds).withMessage('Choose a valid interview round')), maybe(body('interviewDate').isISO8601().toDate().withMessage('Provide a valid interview date')), time('startTime'), time('endTime'), body('endTime').optional().custom((value, { req }) => !req.body.startTime || value > req.body.startTime).withMessage('End time must be after start time'), maybe(body('interviewMode').isIn(modes).withMessage('Choose a valid interview mode')), body('status').optional().isIn(statuses), body('meetingLink').optional({ values: 'falsy' }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Meeting link must be a full URL'), ...['interviewType', 'venue', 'interviewerName', 'notes'].map((field) => body(field).optional({ values: 'falsy' }).isString().trim()), body('interviewerEmail').optional({ values: 'falsy' }).trim().normalizeEmail().isEmail().withMessage('Provide a valid interviewer email')]
}
exports.createRules = interviewRules(false)
exports.updateRules = [param('id').isMongoId().withMessage('Invalid interview id'), ...interviewRules(true)]
exports.idRule = [param('id').isMongoId().withMessage('Invalid interview id')]
exports.listRules = [query('status').optional().isIn(statuses), query('from').optional().isISO8601(), query('to').optional().isISO8601()]
