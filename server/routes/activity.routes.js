const router = require('express').Router()
const controller = require('../controllers/activity.controller')
const { requireAuth } = require('../middleware/auth.middleware')
const validate = require('../middleware/validate.middleware')
const { idRule } = require('../validators/application.validator')
router.get('/', requireAuth, controller.list)
router.get('/applications/:id', requireAuth, idRule, validate, controller.forApplication)
module.exports = router
