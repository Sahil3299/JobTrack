const { body, param, query } = require('express-validator')
const { statuses } = require('../models/Application')
const employmentTypes = ['Full-time', 'Internship', 'Part-time', 'Contract', 'Freelance']
const arrangements = ['Remote', 'Hybrid', 'On-site']; const priorities = ['Low', 'Medium', 'High']
const optionalText = (field, max) => body(field).optional({ values: 'falsy' }).isString().trim().isLength({ max }).withMessage(`${field} is too long`)
function applicationRules(update = false) {
  const maybe = (chain) => update ? chain.optional() : chain
  return [
    maybe(body('company').trim().isLength({ min: 1, max: 120 }).withMessage('Company is required')), maybe(body('jobTitle').trim().isLength({ min: 1, max: 160 }).withMessage('Job title is required')),
    maybe(body('employmentType').isIn(employmentTypes).withMessage('Choose a valid employment type')), maybe(body('workArrangement').isIn(arrangements).withMessage('Choose a valid work arrangement')), maybe(body('applicationDate').isISO8601().toDate().withMessage('Provide a valid application date')),
    body('status').optional().isIn(statuses).withMessage('Choose a valid status'), body('priority').optional().isIn(priorities).withMessage('Choose a valid priority'), body('followUpDate').optional({ values: 'null' }).isISO8601().toDate().withMessage('Provide a valid follow-up date'),
    body('recruiterEmail').optional({ values: 'falsy' }).trim().normalizeEmail().isEmail().withMessage('Provide a valid recruiter email'),
    ...['jobUrl', 'companyWebsite'].map((field) => body(field).optional({ values: 'falsy' }).isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage(`${field} must be a full URL`)), optionalText('location', 120), optionalText('source', 100), optionalText('recruiterName', 100), optionalText('recruiterPhone', 32), optionalText('salaryRange', 100), optionalText('currency', 8), optionalText('notes', 10000)
  ]
}
exports.createRules = applicationRules(false)
exports.updateRules = [param('id').isMongoId().withMessage('Invalid application id'), ...applicationRules(true)]
exports.idRule = [param('id').isMongoId().withMessage('Invalid application id')]
exports.listRules = [
  query('search').optional({ values: 'falsy' }).isString().trim().isLength({ max: 120 }).withMessage('Search must be 120 characters or fewer'),
  query('page').optional({ values: 'falsy' }).isInt({ min: 1, max: 100000 }).toInt(),
  query('limit').optional({ values: 'falsy' }).isInt({ min: 1, max: 100 }).toInt(),
  query('status').optional({ values: 'falsy' }).isIn(statuses),
  query('priority').optional({ values: 'falsy' }).isIn(priorities),
  query('employmentType').optional({ values: 'falsy' }).isIn(employmentTypes),
  query('workArrangement').optional({ values: 'falsy' }).isIn(arrangements),
  query('from').optional({ values: 'falsy' }).isISO8601(),
  query('to').optional({ values: 'falsy' }).isISO8601(),
  query('sort').optional({ values: 'falsy' }).isIn(['newest', 'oldest', 'company', 'status'])
]
